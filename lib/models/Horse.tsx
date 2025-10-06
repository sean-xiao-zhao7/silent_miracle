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

    constructor(
        name: String,
        age: number,
        weight: number,
        starts: number,
        purses: number,
        wins1: number,
        wins2: number,
        wins3: number
    ) {
        this.name = name;
        this.age = age;
        this.weight = weight;
        this.jockeys = [];
        this.odds = [];
        this.starts = starts;
        this.wins1 = wins1;
        this.wins2 = wins2;
        this.wins3 = wins3;
        this.father = "";
        this.mother = "";
        this.purses = purses;
    }

    addJockey(newJockey: string) {
        this.jockeys.push(newJockey);
    }

    addOdds(newOdds: string) {
        this.odds.push(newOdds);
    }
}

export default Horse;
