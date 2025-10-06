// data
import HorsesData from "@/lib/data/horsesData";
import Horse from "@/lib/models/horse";

// components
import HorseListPreview from "@/lib/components/HorseListPreview";

export default function Home() {
    return (
        <div>
            <h1>Silent Miracle</h1>
            <h2>Horse Racing Tracker</h2>
            {HorsesData.horses.map((horse: Horse, index) => {
                return <HorseListPreview horse={horse} key={index} />;
            })}
        </div>
    );
}
