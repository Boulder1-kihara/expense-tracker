document.addEventListener('DOMContentLoaded', () =>{
    const nav = document.getElementById('nav');
    const search = document.getElementById('search');
    const expese = document.getElementById('expese');
    const income = document.getElementById('income');
    const balance = document.getElementById('balance');
    const date = document.getElementById('date');
    const expense = document.getElementById('expense');
    const name = document.getElementById('name');
    const amount = document.getElementById('amount');
    const add = document.getElementById('add-container');
    const adds = document.getElementById('add');
    const hi = document.getElementById('hi');
    const form = document.getElementById('form');
    const usernameinput = document.getElementById('user-name');
    const monthlyincome = document.getElementById('monthly-income');
    const savebutton = document.getElementById('savebutton');
    const incomedisplay = document.getElementById('income-amount');
    const expensedisplay = document.getElementById('expense-amount');
    const balancedisplay = document.getElementById('balance-amount')
    const datescreen = document.getElementById('date-display');
    const expenseNameInput = document.getElementById('expense-name');
    const expenseAmountInput = document.getElementById('expensess-amount');
    const expenseScreen = document.getElementById('expense-screen');
    const expensesScreen = document.getElementById('expenses-screen');
    const expenseinput = document.getElementById('expense-input');
    const saveexpense = document.getElementById('save-expense-button');

    //event listener when the nav button is clicked
    nav.addEventListener('click', () =>{
        form.style.display = 'block';
    });

    //event listener for the nav bar
    savebutton.addEventListener('click', () =>{
        const username = usernameinput.value;

        //retrieves the text value frome the income input and converts it into a floating value input
        const incomevalue = parseFloat(monthlyincome.value);

        if(username){
            //update the hello there with the users name
            hi.textContent = `hello, ${username}`;
        }

        //validats if the entered income amount is a number
        if(!isNaN(incomevalue)){
            //updates the income display element with the income value
            //.tolocale string() adds commas for better readability
            incomedisplay.textContent = incomevalue.toLocaleString();

            //retrieve the current expense amount from the display element
            const currentexpense = parseFloat(expensedisplay.textContent.replace(/,/g, ''));

            //calculate the new balance by subtracting expenses from income
            const newbalance = incomevalue - currentexpense;

            //updates the balance display element with the formatted new balance
            balancedisplay.textContent = newbalance.toLocaleString();
        }

        //hide the form after filling
        form.style.display = 'none';
    });

    function displaycurrentdate(){
        //create a new date object for the current date
        const now =  new Date();

        //extract the day of the month
        const day = now.getDate();

        //extract the month in a word
        //use .tolacale date string to achieve this
        const options = {month: 'long', year: 'numeric'};
        const monthyear = now.toLocaleDateString('en-US', options);

        //compine the parts into desired format
        const formatteddate = `${day}, ${monthyear}`;

        //update text content of your date-screen element
        datescreen.textContent = formatteddate;
    }

    displaycurrentdate();

    adds.addEventListener('click', () =>{
        expenseinput.style.display = 'block';
    });

    saveexpense.addEventListener('click', () =>{
        //get the value from the expense name input field
        const expenseName = expenseNameInput.value;
        //get the value from the expense amount input field and convert it to a number
        const expenseAmount = parseFloat(expenseAmountInput.value);

        if(expenseName && !isNaN(expenseAmount)){
            //create a new div to display the expense
            const newExpense = document.createElement('div');
            newExpense.innerHTML = `<p>${expenseName}</p><p>${expenseAmount.toLocaleString()}</p>`;
            newExpense.style.display = 'flex';
            newExpense.style.justifyContent = 'space-between';
            newExpense.style.padding = '10px';
            newExpense.style.borderBottom = '1px solid #eee';

            let currentTotalExpense = parseFloat(expensedisplay.textContent.replace(/,/g, '')) || 0;
            currentTotalExpense += expenseAmount;
            expensedisplay.textContent = currentTotalExpense.toLocaleString();

            //display the total expense amount at the daily expense
            expenseScreen.textContent = currentTotalExpense.toLocaleString();

            expensesScreen.appendChild(newExpense);

            const incomevalue = parseFloat(incomedisplay.textContent.replace(/,/g, '')) || 0;
            const newbalance = incomevalue - currentTotalExpense;
            balancedisplay.textContent = newbalance.toLocaleString();

            //hide the form and clear the inputs
            expenseinput.style.display = 'none';
            expenseNameInput.value = '';
            expenseAmountInput.value = '';
        }else{
            alert('please enter an expense')
        }
    });

});