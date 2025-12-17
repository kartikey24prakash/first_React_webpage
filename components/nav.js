const nav = ()=>{
        return React.createElement('div',
        {class:'nav'},
        React.createElement('div',
            {class:'left'},
            React.createElement('p', null, 'About Me'),
            React.createElement('p', null, 'Portfolio'),
            React.createElement('p', null, 'Services'),
            React.createElement('p', null, 'Blog')
        ),
        React.createElement('div',
            {class:'right'},
            React.createElement('p',null,'Book A Call',),
            React.createElement('i',{class:"ri-arrow-right-up-long-line"})
        ),
    );
}

export default nav;