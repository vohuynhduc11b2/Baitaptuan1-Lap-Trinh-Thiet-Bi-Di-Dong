import {Person} from "./Bai1";
 export class Student extends Person{
    grade:string;
    constructor(name:string,age:number,grade:string){
        super(name,age)
        this.grade=grade

    }   
 }
