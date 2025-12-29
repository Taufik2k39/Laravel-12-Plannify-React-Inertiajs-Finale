import { ActionDialog } from '@/Components/ActionDialog';
import GetPriorityBadge from '@/Components/GetPriorityBadge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/Components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/Components/ui/dropdown-menu';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Link } from '@inertiajs/react';
import { PiCheckSquare, PiDotsThreeOutlineFill, PiLinkSimple, PiUser } from 'react-icons/pi';

export default function CardList({ card, workspace, handleDeleteCard }) {
    const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
        id: card.id,
        data: {
            type: 'Card',
            card,
        },
    });

    const style = {
        transition,
        transform: CSS.Transform.toString(transform),
    };

    // Tampilan saat sedang drag
    if (isDragging) {
        return (
            <Card
                ref={setNodeRef}
                style={style}
                className="relative flex h-[100px] min-h-[100px] cursor-grab items-center 
                           rounded-xl border border-dashed border-muted-foreground 
                           p-2.5 text-left opacity-30 bg-gray-100"
            ></Card>
        );
    }

    return (
        <Card
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="task relative cursor-grab rounded-xl bg-white shadow-md 
                       hover:shadow-lg hover:ring-2 hover:ring-inset hover:ring-red-500 transition-all"
        >
            <CardHeader>
                {/* Judul + Menu */}
                <div className="flex items-center justify-between gap-x-4">
                    <CardTitle className="line-clamp-2 text-base leading-relaxed tracking-tighter text-gray-800 dark:text-white">
                        <Link
                            href={route('cards.show', [workspace, card])}
                            className="hover:text-red-500 font-semibold"
                        >
                            {card.title}
                        </Link>
                    </CardTitle>
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <PiDotsThreeOutlineFill className="size-4 text-gray-500 hover:text-red-500" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 rounded-lg shadow-md bg-white">
                            <DropdownMenuItem asChild>
                                <Link href={route('cards.edit', [workspace, card])}>Edit</Link>
                            </DropdownMenuItem>
                            <DropdownMenuGroup>
                                <ActionDialog
                                    trigger={
                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                            Delete
                                        </DropdownMenuItem>
                                    }
                                    title="Delete card"
                                    description="Are you sure you want to delete this card?"
                                    action={() => handleDeleteCard(card.id)}
                                />
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                {/* Priority Badge */}
                <div className="mt-2">
                    <GetPriorityBadge priority={card.priority} />
                </div>

                {/* Deskripsi */}
                <CardDescription className="line-clamp-4 leading-relaxed tracking-tighter text-gray-600 mt-2">
                    {card.description}
                </CardDescription>
            </CardHeader>

            <CardContent>
                <div className="flex flex-col space-y-6">
                    {/* Progress & Deadline */}
                    {card.has_task && (
                        <div className="bg-gray-50 rounded-lg p-3 shadow-sm dark:bg-gray-700">
                            <p className="text-sm leading-relaxed tracking-tighter text-muted-foreground">
                                <span className="font-medium text-red-500">{card.percentage}</span> of 100
                            </p>
                            <p className="text-sm leading-relaxed tracking-tighter text-muted-foreground">
                                {card.deadline > 0 ? (
                                    <span className="text-green-600">{card.deadline} days left</span>
                                ) : card.deadline === 0 ? (
                                    <span className="text-yellow-500">Today is deadline</span>
                                ) : (
                                    <span className="text-red-500">Overdue</span>
                                )}
                            </p>
                        </div>
                    )}

                    {/* Info tambahan */}
                    <div className="flex items-center justify-between">
                        {card.has_task && (
                            <div className="flex items-center gap-x-1">
                                <PiCheckSquare className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm leading-relaxed tracking-tighter text-muted-foreground">
                                    {card.tasks_count} Tasks
                                </span>
                            </div>
                        )}
                        {card.members_count > 1 && (
                            <div className="flex items-center gap-x-1">
                                <PiUser className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm leading-relaxed tracking-tighter text-muted-foreground">
                                    {card.members_count} Members
                                </span>
                            </div>
                        )}
                        {card.has_attachment && (
                            <div className="flex items-center gap-x-1">
                                <PiLinkSimple className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm leading-relaxed tracking-tighter text-muted-foreground">
                                    {card.attachments_count} Files
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}