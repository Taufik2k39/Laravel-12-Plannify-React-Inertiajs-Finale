import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { PiHouse, PiLockKeyOpen, PiPlus, PiSquaresFour, PiUser } from 'react-icons/pi';
export default function SidebarResponsive({ auth, url, workspaces }) {
    // console.log(workspaces);
    return (
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white/10 backdrop-blur-md px-6 pb-2 dark:bg-gray-800/10">
            <div className="flex h-16 shrink-0 items-center space-x-1.5">
                <Link href="/" className="-m-1.5 p-1.5 text-2xl font-black leading-relaxed tracking-tighter">
                    Plannify<span className="text-red-500">.</span>
                </Link>
            </div>
             <nav 
                className={cn(
                "flex flex-1 flex-col",
                // Liquid Glass effect
                "bg-white/10 dark:bg-gray-900/30 backdrop-blur-xl border border-white/20 shadow-lg rounded-xl"
                )}
              >
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                    <li>
                        <ul role="list" className="-mx-2 space-y-1">
                            {/* menu */}
                            <li>
                                <Link
                                    href={route('dashboard')}
                                    className={cn(
                                    url.includes('dashboard')
                                    ? 'bg-red-500 text-white'
                                    : 'text-foreground hover:bg-white/30 dark:hover:bg-gray-800/30',
                                    'group flex gap-x-3 rounded-md p-3 text-sm font-semibold leading-relaxed',
                                    'transition-all duration-300 hover:shadow-md hover:shadow-red-200/50'
                                    )}
                                >
                                    <PiHouse
                                        className={cn(
                                            url.includes('dashboard') ? 'text-white' : 'text-foreground',
                                            'h-6 w-6 shrink-0',
                                        )}
                                    />
                                    Dashboard
                                </Link>
                            </li>
                            {/* {auth.is_admin && ( */}
                                <li>
                                    <Link
                                        href={route('users.index')}
                                        className={cn(
                                        url.includes('users')
                                        ? 'bg-red-500 text-white'
                                        : 'text-foreground hover:bg-white/30 dark:hover:bg-gray-800/30',
                                        'group flex gap-x-3 rounded-md p-3 text-sm font-semibold leading-relaxed',
                                        'transition-all duration-300 hover:shadow-md hover:shadow-red-200/50'
                                        )}
                                    >
                                        <PiUser
                                            className={cn(
                                                url.includes('users') ? 'text-white' : 'text-foreground',
                                                'h-6 w-6 shrink-0',
                                            )}
                                        />
                                        People
                                    </Link>
                                </li>
                             {/* )} */}
                            <li>
                                <Link
                                    href={route('mytasks.index')}
                                    className={cn(
                                        url.includes('my-tasks')
                                        ? 'bg-red-500 text-white'
                                        : 'text-foreground hover:bg-white/30 dark:hover:bg-gray-800/30',
                                        'group flex gap-x-3 rounded-md p-3 text-sm font-semibold leading-relaxed',
                                        'transition-all duration-300 hover:shadow-md hover:shadow-red-200/50'
                                    )}
                                >
                                    <PiSquaresFour
                                        className={cn(
                                            url.includes('my-tasks') ? 'text-white' : 'text-foreground',
                                            'h-6 w-6 shrink-0',
                                        )}
                                    />
                                    My Task
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className={cn(
                                        url.includes('logout')
                                        ? 'bg-red-500 text-white'
                                        : 'text-foreground hover:bg-red-100 dark:hover:bg-red-500',
                                        'group flex w-full gap-x-3 rounded-md p-3 text-sm font-semibold leading-relaxed',
                                        'transition-all duration-300 hover:shadow-md hover:shadow-red-200/50'
                                    )}
                                >
                                    <PiLockKeyOpen
                                        className={cn(
                                            url.includes('logout') ? 'text-white' : 'text-foreground',
                                            'h-6 w-6 shrink-0',
                                        )}
                                    />
                                    Logout
                                </Link>
                            </li>
                        </ul>
                    </li>
                    <li>
                        {/* workspaces */}
                        <div className="flex items-center justify-between">
                            <div className="text-xs font-semibold uppercase leading-relaxed text-foreground">
                                Workspace
                            </div>
                            <Link href={route('workspaces.create')}>
                                <PiPlus className="h-4 w-4 text-foreground hover:text-red-500" />
                            </Link>
                        </div>
                        <ul role="list" className="-mx-2 mt-2 space-y-2">
                            {workspaces.map((workspace, index) => (
                                <li key={index}>
                                    <Link
                                        href={route('workspaces.show', [workspace.memberable.slug])}
                                        className={cn(
                                            route().current('workspaces.show', [workspace.memberable.slug])
                                            ? 'bg-red-500 text-white'
                                            : 'text-foreground hover:bg-white/30 dark:hover:bg-gray-800/30',
                                            'group flex gap-x-3 rounded-md p-3 text-sm font-semibold leading-relaxed',
                                            'transition-all duration-300 hover:shadow-md hover:shadow-red-200/50'
                                            )}
                                        >
                                        <span
                                            className={cn(
                                                route().current('workspaces.show', [workspace.memberable.slug])
                                                    ? 'border-red-600 text-red-600'
                                                    : 'border-foreground text-foreground',
                                                'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.625rem] font-medium',
                                            )}
                                        >
                                            {workspace.memberable.name.substring(0, 1)}
                                        </span>
                                        <span className="truncate">{workspace.memberable.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </li>
                </ul>
            </nav>
        </div>
    );
}
