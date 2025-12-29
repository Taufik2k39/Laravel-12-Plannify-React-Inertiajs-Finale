import { Badge } from '@/Components/ui/badge';
import { STATUS } from '@/lib/utils';
export default function GetStatusBadge({ status }) {
    const { TODO, INPROGRESS, ONREVIEW, DONE, UNKNOWN } = STATUS;
    let badge, text;
    switch (status) {
        case TODO:
            badge = 'bg-red-500 hover:bg-red-600';
            text = TODO;
            break;
        case INPROGRESS:
            badge = 'bg-orange-500 hover:bg-orange-600';
            text = INPROGRESS;
            break;
        case ONREVIEW:
            badge = 'bg-yellow-500 hover:bg-yellow-600';
            text = ONREVIEW;
            break;
        case DONE:
            badge = 'bg-green-500 hover:bg-green-600';
            text = DONE;
            break;
        default:
            badge = '';
            text = UNKNOWN;
    }
    return <Badge className={badge}>{text}</Badge>;
}
