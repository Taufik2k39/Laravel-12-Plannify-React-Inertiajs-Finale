import { cn } from '@/lib/utils';
export default function HeaderForm({ className, title, subtitle }) {
    return (
        <div className={cn('px-4 sm:px-0', className)}>
            <div className="mx-auto flex flex-col gap-x-8 lg:mx-0">
                <h2 className="text-base font-semibold leading-relaxed text-foreground">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{subtitle}</p>
            </div>
        </div>
    );
}
