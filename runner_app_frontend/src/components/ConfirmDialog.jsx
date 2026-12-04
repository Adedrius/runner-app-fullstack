import { useEffect, useRef } from 'react'

function ConfirmDialog({
    open,
    title,
    message,
    onConfirm,
    onCancel,
    loading,
    error
}) {
    const dialogRef = useRef(null)

    // Control the native dialog
    useEffect(() => {
        const dialog = dialogRef.current

        if (open && !dialog.open) {
            dialog.showModal()
        } else if (!open && dialog.open) {
            dialog.close()
        }
    }, [open])

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="dialog-title"
            aria-describedby="dialog-message"
            onCancel={(event) => {
                event.preventDefault()
                if (!loading) onCancel()
            }}
            className="fixed m-auto w-[90%] max-w-md
            bg-[#171E28] border border-[#293340]
            rounded-xl p-6 text-white
            backdrop:bg-black/70 shadow-2xl"
        >
            <h2 id="dialog-title" className="text-xl font-semibold mb-3">
                {title}
            </h2>

            <p id="dialog-message" className="text-gray-400 mb-6">
                {message}
            </p>

            {error && (
                <p role="alert" className="text-red-400 mb-4">
                    {error}
                </p>
            )}

            <div className="flex justify-end gap-3">

                <button
                    autoFocus
                    onClick={onCancel}
                    disabled={loading}
                    className="px-5 py-2 rounded-lg
                    border border-[#293340]
                    hover:bg-[#293340] transition-colors
                    disabled:opacity-50"
                >
                    Cancel
                </button>

                <button
                    onClick={onConfirm}
                    disabled={loading}
                    className="px-5 py-2 rounded-lg
                    bg-red-600 hover:bg-red-700
                    font-semibold transition-colors
                    disabled:opacity-50"
                >
                    {loading ? 'Deleting...' : 'Delete Run'}
                </button>

            </div>
        </dialog>
    )
}

export default ConfirmDialog