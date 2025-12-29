<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request; 
use Inertia\Response; 
use App\Enums\WorkspaceVisibility; 
use App\Enums\CardStatus; 
use App\Traits\HasFile; 
use App\Http\Requests\WorkspaceRequest;
use App\Models\Workspace; 
use App\Http\Resources\WorkspaceResource;
use App\Http\Resources\CardResource;
use Illuminate\Http\RedirectResponse;
use App\Models\Member; 
use App\Models\User;
class WorkspaceController extends Controller
{
    use HasFile;
    public function create(): Response
    {
        return inertia(component: 'Workspaces/Create', props: [
            'page_settings' => [
                'title' => 'Create Workspace',
                'subtitle' => 'Fill out this form to add a new workspace',
                'method' => 'POST',
                'action' => route('workspaces.store'),
            ],
            'visibilities' => WorkspaceVisibility::options(),
        ]);
    }
    public function store(WorkspaceRequest $request): RedirectResponse
    {  
    $name = $request->name;
    $slug = str()->slug($name . str()->uuid(10));
    $coverPath = $this->upload_file($request, 'cover', 'workspaces/cover/image');
    $logoPath = $this->upload_file($request, 'logo', 'workspaces/logo/image');
    \Log::info('Cover path: ' . $coverPath);
    \Log::info('Logo path: ' . $logoPath);
    $workspace = $request->user()->workspaces()->create([
        'name' => $name,
        'slug' => $slug,
        'cover' => $coverPath,
        'logo' => $logoPath,
        'visibility' => WorkspaceVisibility::tryFrom($request->visibility) ?? WorkspaceVisibility::default(),
    ]);
    $workspace->members()->create([
        'user_id' => $request->user()->id,
        'role' => $workspace->user_id === $request->user()->id ? 'Owner' : 'Member',
    ]);
    flashMessage('Workspace information saved successfully');
    return to_route('workspaces.show', $workspace);
    }
    public function show(Workspace $workspace): Response
    {
        return inertia(component: 'Workspaces/Show', props: [
            'cards' => fn() => CardResource::collection($workspace->load([
                'cards' => fn($q) => $q->withCount(['tasks','members','attachments'])->with([
                    'attachments',
                    'members',
                    'tasks' => fn($task) => $task->withCount('children'),
                  ])->orderBy('order')
                ])->cards),
            'workspace' => fn() => new WorkspaceResource($workspace->load('members')),
            'page_settings' => [
                'title' => $workspace->name,
            ],
            'statuses' => fn() => CardStatus::options(),
        ]);
    }
    public function edit(Workspace $workspace): Response
    {
         return inertia(component: 'Workspaces/Setting', props:[
        'workspace' => fn() => new WorkspaceResource($workspace),
        'page_settings' => [
            'title' => 'Edit Workspace',
            'subtitle' => 'Fill out this form to edit workspace',
            'method' => 'PUT',
            'action' => route('workspaces.update', $workspace),
        ],
        'visibilities' => WorkspaceVisibility::options(),
       ]);
    }
    public function update(Workspace $workspace, WorkspaceRequest $request): RedirectResponse
    {
    $name = $request->name;
    $coverPath = $request->hasFile('cover') 
    ? $this->update_file($request, $workspace, 'cover', 'workspaces/cover/image') 
    : $workspace->cover;
    $logoPath = $request->hasFile('logo') 
    ? $this->update_file($request, $workspace, 'logo', 'workspaces/logo/image') 
    : $workspace->logo;
    \Log::info('Cover path: ' . $coverPath);
    \Log::info('Logo path: ' . $logoPath);
    $workspace->update([
        'name' => $name,
        'slug' => str()->slug($name . str()->uuid(10)),
        'cover' => $coverPath,
        'logo' => $logoPath,
        'visibility' => WorkspaceVisibility::tryFrom($request->visibility) ?? WorkspaceVisibility::default(),
    ]);
    if ($request->hasFile('cover')) {
        $coverPath = $request->file('cover')->store('public');
        $workspace->cover = basename($coverPath); // atau simpan path lengkap jika perlu
    }
    if ($request->hasFile('logo')) {
        $logoPath = $request->file('logo')->store('public');
        $workspace->logo = basename($logoPath);
    }
    flashMessage('Workspace information updated successfully');
    return to_route('workspaces.show', $workspace);
    }
    public function destroy(Workspace $workspace): RedirectResponse{
        $this->delete_file($workspace, 'cover');
        $this->delete_file($workspace, 'logo');
        $workspace->members()->delete();
        $workspace->delete();
        flashMessage('Data Workspace succesfull Deleted');
        return to_route('dashboard', $workspace);
    }
    public function member_store(Workspace $workspace, Request $request): RedirectResponse
    {
        $request->validate([
            'email' => [
                'required',
                'email',
                'string',
            ],
        ]);
        $user = User::query()->where('email', $request->email)->first();
        if(!$user){
            flashMessage('Unregister user.', 'error');
            return back();
        }
        if($workspace->members()->where('user_id', $user->id)->exists()){
            flashMessage('User is already a member of this workspace','error');
            return back();
        }
        $workspace->members()->create([
            'user_id' => $user->id,
            'role' => 'Member',
        ]);
        flashMessage('Member succesfull invited');
        return back();
    }
    public function member_destroy(Workspace $workspace, Member $member): RedirectResponse
    {
        $member->delete();
        flashMessage('Member succesfull deleted');
        return back();
    }
}


