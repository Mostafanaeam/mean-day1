// var arr=[10,20,30]
// var arr2=[40,50,60]

// var arr4 = arr
// arr4[0] = 90

// console.log(arr4)
// console.log(arr)

// var arr5 = [...arr]

// arr5[1] = 100
// console.log(arr5)

// function sum(){
//     let s=0;
//     for(let i = 0; i<arguments.length; i++){
//         s += arr5[i];
//     }
//     return s;
// }
// console.log(sum(...arr))

// var names = ["ali","mostafa","mosa","bassem"]
// var res= names.filter((item)=>{
// return item.startsWith("m")
// }
// )
// console.log(res)
// =====================================================

var getIds = new Promise((resolve, reject) => {
    setTimeout(() => {
        var ids = [1, 2, 4, 4, 5];
        if (ids) {
        resolve(ids);
        } else {
        reject("error to get Ids");
        }
    }, 2000);
    });

getIds
    .then((ids) => {
    console.log(ids);
    getUser(ids[3])
        .then((user) => {
        console.log(user);
        })
        .catch((err) => {
        console.log(err);
        });
    })
    .catch((err) => {
    console.log(err);
    });
function getUser(_id) {
    return new Promise((res, rej) => {
    setTimeout(() => {
        var user;
        //  = {
        //   //   id: _id,
        //   //   name: "ali",
        //    };
        if (user) {
        res(user);
        } else {
        rej("error to get User");
        }
    }, 500);
    });
}
function getAdd(name) {
    return new Promise((res, rej) => {
    setTimeot(() => {
        var add=
        {
            name : name,
            address:add,
        };
        if (add) {
        res(add);
        } else {
        rej("error to get add");
        }
    }, 500);
    });
}