export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <p {...props} className={'x.text-sm trackink mt-2 tracking-tighter text-red-600' + className}>
            {message}
        </p>
    ) : null;
}
