class Jockey {
    name: string;
    sts: number;
    firsts: number;
    seconds: number;
    thirds: number;
    purses: number;

    constructor(
        name: string,
        sts: number,
        firsts: number,
        seconds: number,
        thirds: number,
        purses: number
    ) {
        this.name = name;
        this.sts = sts;
        this.firsts = firsts;
        this.seconds = seconds;
        this.thirds = thirds;
        this.purses = purses;
    }
}

export default Jockey;
