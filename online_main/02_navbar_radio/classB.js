import { ViewElement } from './viewelement.js';

class ClassB extends ViewElement {
    constructor() {
        super('classB');
        this.div.textContent = 'ClassBDiv';
        this.div.classList = "hidden"
    }
}

export {ClassB}