class Horse {
    name: String;
    age: number;
    weight: number;
    jockeys: String[];
    odds: String[];
    starts: number;
    wins1: number;
    wins2: number;
    wins3: number;
    father: string;
    mother: string;
    purses: number;

    constructor(name: String, age: number, weight: number) {
        this.name = name;
        this.age = age;
        this.weight = weight;
        this.jockeys = [];
        this.odds = [];
        this.starts = 0;
        this.wins1 = 0;
        this.wins2 = 0;
        this.wins3 = 0;
        this.father = "";
        this.mother = "";
        this.purses = 0;
    }

    addJockey(newJockey: string) {
        this.jockeys.push(newJockey);
    }

    addOdds(newOdds: string) {
        this.odds.push(newOdds);
    }
}

export default Horse;
