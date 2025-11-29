function greet(arr)
{
    for(let user of arr)
    {
        if(user.age>18 && user.gender =="male")
        {
            console.log("Hii, " + user.name + " "+ user.age + " " + user.gender);
        } 
        else
            {
                console.log("Ok");
            }
    }  
}

const users = 
[
    {
        name:"Kookie",
        age:27,
        gender:"male"
    },
    {
        name:"Deepti",
        age:19,
        gender:"female"
    }
];

greet(users);