import HorseList from "@/lib/components/HorseList";

export default function Home() {
    return (
        <div className="padded-border-container">
            <h1 className="center">Silent Miracle</h1>
            <h2 className="center">Horse Racing Tracker</h2>
            <HorseList />
        </div>
    );
}
