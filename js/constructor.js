function create_circle(radius){
    this.radius=radius;
    this.greet=function(){
        console.log("hi");
    }
}
const obj=new create_circle(3);
obj.greet();
