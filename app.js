import nav from "./components/nav.js";
import hero from "./components/hero.js";
const app = ()=>{
    return React.createElement(
        'div',
        null,
        React.createElement(nav),
        React.createElement(hero)


    );
};

export default app;

