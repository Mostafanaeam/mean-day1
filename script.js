// console.log(x);

// var x=10
// x="ali";
// console.log(x);

// let n="nagwan";
// n=30;
// console.log(n);

// const n1=49

// function sum(x){

//   return x+x;

// }
// var s=(x)=> x+x;

// console.log(s(5))
// console.log(sum(10));
var num = 20;

// document.getElementsByTagName('button')[0].addEventListener('click',function(){
// this.innerHTML="heba"
// })
// document.getElementsByTagName('button')[0].addEventListener('click',function(){

//   setTimeout(()=>{
// this.innerHTML="heba"
// console.log(this)

// console.log("heba")
//   },1000)
//   // this.innerHTML="heba"
//   })
//spreed oprator
// var arr = [10, 20, 30];
// var arr2 = [40, 50, 60];
// var arr4 = arr;
// arr4[2] = 50;
// var arr7 = [...arr];
// arr7[2] = 80;
// console.log(arr7);
// console.log(arr);
// var arr3 = [...arr, ...arr2];
// console.log(arr3);

// function sum() {
//   let s = 0;
//   for (let i = 0; i < [...arr].length; i++) {
//     s += arr7[i];
//   }
//   return s;
// }
//spreed operator
// function sum() {
//   let s = 0;
//   for (let i = 0; i < arguments.length; i++) {
//     s += arr7[i];

//     return s;
//   }
// }
// console.log(sum(...arr));
//rest parameter
// function sum1(...x) {
//   console.log(x);
//   let n = 0;
//   for (let i = 0; i < x.length; i++) {
//     n += x[i];
//   }
//   return n;
// }
// console.log(sum1(10, 20, 30, 40, 50));
// string letral
// var x=10,y=50,z=100;
// console.log("the first number x"+ x + "the seconed umber"+y)
// console.log(`the first number x ${x}the seconed umber ${y}`)
// //filter find findindex,map,flat,includes
// var names=["ahmed","mohamed","ali","yosif"]
// var res=names.filter((item)=>{
// return item.startsWith("a")
// })
// console.log(res)

//promise
// var x = 10;
// console.log(x);
// var y = 20;
// console.log(y);
// var ids = [1, 2, 3, 4, 5];
// setTimeout(() => {
//   if (ids) {
//     console.log(ids);
//     setTimeout(() => {
//       var user = {
//         id: ids[2],
//         name: "ali",
//       };
//       console.log(user);
//       setTimeout(() => {
//         var address = {
//           name: user.name,
//           city: "aswan",
//         };
//         console.log(address)
//       }, 1000);
//     }, 500);
//   }
// }, 2000);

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
// getUser(3).then((user)=>{
// console.log(user)
// }).catch((err)=>{
//   console.log(err)
// })
