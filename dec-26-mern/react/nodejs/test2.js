const employee=[
    {
        "id":100001,
        "name":"suresh kumar",
        "salary":20000
    },
    
    {
        "id":100002,
        "name":"umesh kumar",
        "salary":220000
    },

    {
        "id":100003,
        "name":"lalita kumari",
        "salary":90000
    },

    {
        "id":100004,
        "name":"priyambada saxsena",
        "salary":80000
    },
]
console.log(JSON.stringify(employee))
console.log(JSON.stringify(employee[0]))
console.log(JSON.stringify(employee[1]))

console.log('\nusing for each method\n')

employee.forEach(element => {
     console.log(element)
});

console.log('sorted by name')

employee.sort((a,b)=>{
    return (a.name.localeCompare(b.name))
})

employee.forEach(
 element => {
     console.log(element)
}   
)
console.log('sorted by salary')

employee.sort((a,b)=>{
    return (a.salary-b.salary)
})

employee.forEach(
 element => {
     console.log(element)
}   
)