import { ViewElement} from './viewelement.js';

class ClassA extends ViewElement {
    constructor() {
        super('classA');
        this.div.textContent = 'ClassADiv';
        this.div.classList = "hidden"
    }
}

export {ClassA}