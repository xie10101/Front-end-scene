class EventBus {
    //  事件数组 ：
 events
    constructor()
     {
     this.events = new Map()  // Map 结构 
     }

    on(str,fun){

    if(this.events.has(str)){
         
        this.events.get(str).push(fun)
    }else{
        this.events.set(str,[fun]) 
    }
     // 返回取消订阅函数的作用 ：
     return ()=>{
        this.off(str,fun)
      } 
   }

     off( str,fun) // fun 的作用 ？ 
     {
         if(!this.events.has(str)){
            return;
        } 

        //  如果没有这个键 -直接return
        // get 获取 对应的 事件数组 
        // off 用于删除单个事件订阅  -- 我们把不同的callback作为不同订阅 
         
        let callbacks= this.events.get(str);
        // 创建一个 新的并set 

         let newCalls =  callbacks.filter(item=>item!==fun) 

        this.events.set(str, newCalls);

 /// 或者在数组中直接 删除操作 ：

         let index = callbacks.indexOf(fun) //==-1
         if(index!==-1)
         {
             callbacks.splice(index,1) // 起始位置 + 删除个数 
         } 
          // 如果删除后 数组为空 ，则删除对应的键值对 

          if(callbacks.length===0)

          {

              this.events.delete(str)

          }
         return  
     }

/**

 *     once(event, callback) {
        const wrapper = (...args) => {
            this.off(event, wrapper);
            callback(...args);
        };
        return this.on(event, wrapper);
    }} str 
 
 */

     // once  任然用于订阅但是只调用一次 

     once(str,fun)

      {

          const wrapper = (...args) => {

            this.off(str, wrapper); // 先删除后执行 

            fun(...args); /// 因为内部是未知的可能重复订阅方法-导致删除新订阅 

        };

        return this.on(str, wrapper);
      }
         


    emit(str,...args){
//  如果没有传递 str ：
//  可以如何传递剩余参数 -- 就以剩余参数的形式  ？
//  将map中对应的fun数组参数取出后 - foreach 依次执行 - 并将 args 参数 作为函数执行的this指向 ？？ -- 直接传递参数的方式 ？？ 
//  为啥要使用 this - 事件系统一般有啥特点 
         if(!this.events.has(str))
         {
             console.error("不错在对应监听和订阅")
         }else{
             let eventFuns = this.events.get(str);
             eventFuns.forEach(fun => {
                fun.apply(this,args) // 回调里可以 访问事件总线本身 
             }); 
         }          
    }      
}

/** 

function fun(a,b,...args)
{
         console.log(args)
         // [[ 1213, 123 ]]
         // 23 34 --把剩下不管啥参数 都 放到数组中 
         console.log(a,b)
}

fun(23,34,[1213,123])

const bus= new EventBus();

bus.on("nihao",(str)=>{
    console.log(str);
})

bus.emit("nihao","hellow")

*/



