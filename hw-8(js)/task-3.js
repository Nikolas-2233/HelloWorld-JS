const intervalId = setInterval(() => {
   console.log(new Date());
}, 3000);

setTimeout(() => {
   clearInterval(intervalId);
   console.log('30 секунд прошло');
}, 30000);