// import img from "./C:\Users\HP\Desktop\React\project_1\components\biJ9gMhaMo1KzmK80NLpwSBDZvw-removebg-preview.png";
const hero = ()=>{
    return React.createElement('div',{class:'hero'},
        // React.createElement('div',{class:'leftline'},
        //     React.createElement('div',{class:'year'},
        //         React.createElement('p',null,'2025')
        //     ),
        //     React.createElement('div',{class:'sep'},''),
        //     React.createElement('div',{class:'pro'},'Product designer')
        // )

        React.createElement('div',{class:'num'},
            React.createElement('div',{class:'pro'},
                React.createElement('h2',null,'+200'),
                React.createElement('p',null,'Project completed'),
            ),
            React.createElement('div',{class:'start'},

                React.createElement('h2',null,'+50'),
                React.createElement('p',null,'Startup raised'),
            )
        ),
        React.createElement('div',{class:'hello'},
            React.createElement('h4',null,'Hello',

            ),
            React.createElement('p',null,'--Its D.Nova a design wizerd')
        ),
        React.createElement('div',{class:'scroll'},
            React.createElement('p',null,'Scroll'),
            React.createElement('i',{class:"ri-arrow-down-long-line"})
        ),
        // React.createElement('div',{className:'img'},
        //     React.createElement('img',{
                
                
        //     class:'heropic',
        //     alt:'.',
        // }

        // )

        // ),
        React.createElement(

             'div',
            {    className: 'img' },


             React.createElement('img', {
                    src: './components/biJ9gMhaMo1KzmK80NLpwSBDZvw-removebg-preview-modified.png',
                     className: 'heropic',
                    alt: 'hero image'
                 })
        )

        
    );
} 

export default hero