const person={
    firstname:'manem',
    lastname:'yamini',
    get fullName(){
        return `${this.firstname} ${this.lastname}`;
    },
    set fullName(value){
        const arr=value.split(' ');
        this.firstname=arr[0];
        this.lastname=arr[1];
    }
};
person.fullName='oleti Yamani';
console.log(person.fullName);