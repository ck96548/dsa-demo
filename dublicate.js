let k = 2;
     
let nums = [1, 1, 3, 6, 6, 3,2];

function duplicateNum( k, nums){
  
      const map = new Map();
   
      for(let i = 0; i< nums.length; i++){
          let ele = nums[i];
        if(map.has(ele)){   
          
          let previndex = map.get(ele); 
          if(  k== i-previndex){
            return true;
          }
 
        }else{
          map.set(ele,i); // 1:0 3:2 6:3 2:4
        }
    

         
      }
      
      return false;
}
  console.log("satyam")
  console.log(duplicateNum( k, nums))
