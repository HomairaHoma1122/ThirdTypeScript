const addadList: number [] = [3,12,422,-657,0,0,9,53445,45,-967];
for(let i of addadList){
    console.log(i);
}

const m:(number | string | boolean)[] = [87, "Homa", true];
for(let itm of m){
    console.log(itm);
}



const l:(number | number | string | string |
    {
        name: string,
        age: number,
        isMarrid: boolean
    }
)[] = [180,32,"Alia", "Shahnaz",
    {
        name: "Zahra",
        age: 23,
        isMarrid: true
    }
]
console.log(l);

function greeting():void{
   console.log("Hi, I am coding")
}
greeting();

function addad(a:number, w:number):void{
    console.log(a+w);
}
addad(321,357356);