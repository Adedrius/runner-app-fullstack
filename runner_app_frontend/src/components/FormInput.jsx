function FormInput({ label, id, ...props }) {
    return (
        <div className="flex flex-col gap-2">

            <label htmlFor={id} className="text-sm text-gray-400">
                {label}
            </label>

            <input
                id={id}
                {...props}
                className="w-full bg-[#0D1117] border border-[#293340]
                rounded-lg px-4 py-3 text-white outline-none
                focus:border-green-400 scheme-dark"
            />

        </div>
    )
}

export default FormInput