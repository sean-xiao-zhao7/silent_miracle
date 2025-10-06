import Horse from "@/lib/models/horse";

export default function HorseListPreview({ horse }: { horse: Horse }) {
    return (
        <div className="horse-list-preview">
            <p>{horse.name}</p>
            <p>{horse.age}</p>
        </div>
    );
}
