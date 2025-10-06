// data
import HorsesData from "@/lib/data/horsesData";
import Horse from "@/lib/models/horse";

// components
import HorseListPreview from "@/lib/components/HorseListPreview";

export default function HorseList() {
    return (
        <div className="horse-list">
            {HorsesData.horses.map((horse: Horse, index) => {
                return <HorseListPreview horse={horse} key={index} />;
            })}
        </div>
    );
}
