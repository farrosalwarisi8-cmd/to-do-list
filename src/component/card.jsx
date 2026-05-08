import Button1 from "./button"
function Card({ title, desc, status, onEdit, onDelete }) {
    return (
        <div className="flex flex-row justify-center">
        <div className="bg-blue-50 shadow-xl rounded-lg p-4 text-center space-y-2 w-200 flex flex-col items-center my-4">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm text-gray-600">{desc}</p>
            <p className="text-xs mt-2 text-blue-600 font-medium">{status}</p>
            <div className="flex gap-2 mt-2">
                <Button1 variant="warning" onClick={onEdit}>Edit</Button1>
                <Button1 variant="danger" onClick={onDelete}>Delete</Button1>
            </div>
        </div>
        </div>
    )
}

export default Card;