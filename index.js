/*---------------1---------------*/
const car = {
    brand: 'Dodge',
    model: 'Ram',
    color: 'White',
    year: '2026',
    engine: '6.2L v8',
}

let { brand, model, ...others } = car;

console.log(`${brand} ${model}`);
console.log(others);
/*------------------------------*/

console.log(`\n`)

/*---------------2---------------*/
const defaultSettings = {
    mode: 'Light',
    ui_scale: '100',
    language: 'English',
    region: 'Unknown',
}

let userSettings = {
    mode: 'Dark',
    region: 'Georgia',
}

let merged = { ...defaultSettings, ...userSettings };

console.log(merged);
/*------------------------------*/

console.log(`\n`)

/*-------------HW1---------------*/
const calculateTotal = (...args) => {
    let res = 0;
    args.forEach(n => {
        res += n;
    })
    return res;
}

console.log(calculateTotal(1, 2, 3))
console.log(calculateTotal(2, 2, 2, 4, 4))
/*------------------------------*/

console.log(`\n`)

/*-------------HW2---------------*/
let students = [
    {
        name: 'Irakli G.',
        grades: [90, 85, 90, 95, 100]
    },
    {
        name: 'Vano M.',
        grades: [68, 54, 80, 90, 80]
    },
    {
        name: 'Saba K.',
        grades: [100, 95, 90, 95, 100]
    },
]

students.forEach(({name, grades}) => {
    console.log(`სტუდენტ ${name} პირველი ნიშანი არის ${grades[0]}`);
})

