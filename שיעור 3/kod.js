// fsPromises.readFile( './', options )
// const data= require('./users.json').promise

// s;
const { promises } = require('dns');
const fs = require('fs');
const { parse } = require('path');
countActive = 0;
fs.promises.readFile('./users.json')
    .then(function(result) {
        arr = JSON.parse(result)
        let newArr = []
        let a = []
        while (arr.length > 0) {
            a = arr.splice(0, 5);
            newArr.push(a);
        }

        for (let i = 0; i < newArr.length; i++) {
            checkActive(newArr[i])
        }
        console.log(countActive)
    }).catch(function(result) {})




function checkActive(arrays) {
    let promise = new Promise((resolve, reject) => {
        resolve(arrays)
    })
    promise.then(
        (arrays) => {
            arrays.forEach(element => {
                console.log(element.name)
                if (element.active == 1)
                    countActive += 1
            })
        }
    )
}



setTimeout(() => { console.log(countActive) }, 1000)