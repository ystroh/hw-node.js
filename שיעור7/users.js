const dayjs = require("dayjs");
//const nanoid = require("nanoid")

import { nanoid } from 'nanoid'

users = [
    {
        id:0,
        name:"yehudit",
        ageYear:18,
        ageMonth:11
    },
    {
        id:0,
        name:"michal",
        ageYear:19,
        ageMonth:5
    },
    {
        id:0,
        name:"nomi",
        ageYear:3,
        ageMonth:6
    },
    {
        id:0,
        name:"tamer",
        ageYear:7,
        ageMonth:9
    }
    ,
    {
        id:0,
        name:"miryam",
        ageYear:11,
        ageMonth:10
    }
]

function calcBirthday(user)
{







    user.forEach(u=> {
      let today2 = dayjs();
      today2=  today2.subtract(u.ageMonth, 'month')
      today2=  today2.subtract(u.ageYear,'year')
        console.log(today2.format("YYYY-MM-DD"))
        u.id = nanoid()
        console.log(u.id)
    
    
    
    })
}
calcBirthday(users);

const figlet = require('figlet');


figlet('users:', function(err, data) {
    if (err) {
        console.log('Something went wrong...');
        console.dir(err);
        return;
    }
    console.log(data);
});