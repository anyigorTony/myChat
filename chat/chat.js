let account1 = {
    owner: "tony",
    SecondName: "anyigor",
    password: "4001",
    phone: "09083498293",
    // messages: [],
}

let account2 = {
    owner: "Glory",
    SecondName: "Oba",
    password: "6665",
    phone: "09056498393",
    // messages: [],
}

let account3 = {
    owner: "Grace",
    SecondName: "San",
    password: "1171",
    phone: "09637498393",
    // messages: [],
}

let account4 = {
    owner: "wisdom",
    SecondName: "Kole",
    password: "5093",
    phone: "09084643839",
    // messages: [],
}


let account5 = {
    owner: "Kante",
    SecondName: "maye",
    password: "4000",
    phone: "09086348393",
    // messages: [],
}

let account6 = {
    owner: "Rav",
    SecondName: "Mangba",
    password: "6665",
    phone: "09026749839",
    // messages: [],
    alert: [],
}

let account7 = {
    owner: "val",
    SecondName: "agata",
    password: "1011",
    phone: "09083632839",
    // messages: [],
}

let account8 = {
    owner: "cynthia",
    SecondName: "aga",
    password: "4444",
    phone: "09083633873",
    // messages: [],
}

let account9 = {
    owner: "ugo",
    SecondName: "oge",
    password: "1111",
    phone: "09038474933",
    // messages: [],
}

let account10 = {
    owner: "chi",
    SecondName: "ige",
    password: "2394",
    phone: "090835028393",
    // messages: [],
}

let accounts = [account1, account2, account3, account4, account5, account6, account7, account8, account9, account10];

accounts = JSON.parse(localStorage.getItem("general")) || accounts
console.log(accounts);

accounts.forEach((ele) => {
    ele.messages = JSON.parse(localStorage.getItem(`id_${ele.phone}`)) || []
})

let name_user = document.querySelector("#name");
let password = document.querySelector("#password");
let login = document.querySelector("#log");
let message_received = document.querySelector("#messageReceived");
let message_sent = document.querySelector("#Sent");
let Sent = document.querySelector("#Sent");
let container = document.querySelector(".container");
let send = document.querySelector("#send_message");
let tx_area = document.querySelector("#txarea");
let log_form = document.querySelector("#LogForm");
let messages = document.querySelector("#messages");
let errors = document.querySelector("#error");
let greet = document.querySelector("#greet");
let logout = document.querySelector("#logout");
let message_to = document.querySelector("#message_to")
let msg_with = document.querySelector("#msg_with");
let msg_error = document.querySelector("#msg_error")
let chats = document.querySelector("#chats");
let both_container = document.querySelector("#both_container");
let friends = document.getElementById("_chats");
let emptyAnimation = document.querySelector(".emptyAnimation");
let sign_form = document.querySelector("#sign_up")
let sign_first_name = document.querySelector("#first_n")
let sign_second_name = document.querySelector("#second_n")
let sign_password = document.querySelector("#sign_password")
let sign_phone = document.querySelector("#sign_phone")
let sign = document.querySelector(".sign");
let mess = document.querySelector(".mess");
let back = document.querySelector(".back");
console.log(back);


sign.addEventListener("click", () => {
    log_form.style.display = "none"
    sign_form.style.display = "grid"
    mess.style.display = "none"
    greet.textContent = ""
    back.style.display = "block"
})

sign_form.addEventListener("submit", successful)

function successful(event) {
    event.preventDefault()
    let s_name = sign_first_name.value;
    let sec_name = sign_second_name.value;
    let s_password = sign_password.value;
    let s_phone = sign_phone.value
    let previous = accounts.find(e => {
        return e.password == s_password || e.phone == s_phone
    })

    if (previous) {
        if (previous.password == s_password) {
            Error_message("A user is using the password")
        }
        if (previous.phone == s_phone) {
            Error_message("The phone number already exist");
        }
    } else {
        let new_user = {
            owner: s_name,
            SecondName: sec_name,
            phone: s_phone,
            password: s_password,
            messages: []
        }
        accounts.push(new_user);
        localStorage.setItem("general", JSON.stringify(accounts))

        log_form.style.display = "block"
        sign_form.style.display = "none"
        mess.style.display = "block"
        name_user.value = s_name;
        password.value = s_password
        errors.textContent = ""
    }
}

log_form.addEventListener("submit", LogInCheck)
logout.addEventListener("click", logout_btn)
send.addEventListener("click", messaging)

let Current_user = null;
let setting = null;

function LogInCheck(event) {
    friends.innerHTML = ""
    event.preventDefault();
    let User = name_user.value.trim();
    let user_password = password.value.trim();

    let FindUser = accounts.find((e) => e.owner == User && e.password == user_password)
    Current_user = FindUser;
    if (FindUser) {
        errors.textContent = ""
        msg_error.textContent = ""
        both_container.style.display = "flex"
        both_container.style.gap = "10px"
        logout.style.display = "block"
        document.querySelector("nav").classList.add("navigate")
        greet.textContent = `HELLO ${FindUser.owner.toUpperCase()} WELCOME BACK`;
        log_form.style.display = "none"
        Sent.textContent = ""
        container.classList.add("container_rep");
        emptyAnimation.style.display = "block"
        messages.style.display = "none"
        back.style.display = "none"
        accounts.sort().forEach(ele_chooses)
        console.log(accounts);
    } else {
        Error_message("User Name or password is incorrect")
    }
}

function logout_btn() {
    if (log_form.style.display == "none") {
        log_form.style.display = "block"
    } else {
        log_form.style.display = "none"
    }
}

function Error_message(error) {
    errors.textContent = error
}
sending_user = null

function save_message(own) {
    localStorage.setItem(`id_${own.phone}`, JSON.stringify(own.messages))
}

function messaging() {
    let number = message_to.value;
    let send_to = accounts.find(e => number == e.phone);
    sending_user = send_to;
    if (send_to) {
        msg_error.textContent = ""
        if (tx_area.value == "") {
            Sent.append("")
        } else if (Current_user.phone == number) {
            msg_error.textContent = `You cannot message your self!`
            msg_with.textContent = ""
        } else {
            send_store(send_to, "receive", Current_user, send_to);
            send_store(Current_user, "send", Current_user, send_to);
            tx_area.value = ""
            tx_area.focus()
        }
    } else {
        msg_error.textContent = `Number is not found!`
        msg_with.textContent = ""
    }
}

let message = ""
function send_store(account, type, Current_user, receiver) {
    let send_time = new Date().toLocaleTimeString()
    if (type == "receive") {
        message = {
            from: Current_user.phone,
            to: account.phone,
            msg: `<div class="cont_send"><p class = "receive">${tx_area.value}</p><div class ="time">${send_time}</div></div>`,
        }
    } else if (type == "send") {
        message = {
            from: receiver.phone,
            to: account.phone,
            msg: `<div class="cont_send dr"><p class ="send">${tx_area.value}</p><div class ="time">${send_time}</div></div>`
        }
    } else {
        msg_with.textContent = ""
        message_to.value = ""
    }
    account.messages.push(message)
    console.log(account.messages);

    if (account == Current_user) {
        let newEle = document.createElement("div");
        newEle.innerHTML = message.msg;
        newEle.classList.add("sending");
        Sent.appendChild(newEle);
    }
    save_message(account)
}

function retain_color(ele) {
    ele.classList.add("change")
    ele.classList.remove("colors")

}

function ele_chooses(ele) {
    let newEle = document.createElement("div")
    newEle.classList.add("des_chat")
    newEle.innerHTML = `${ele.owner} ${ele.SecondName}`
    friends.appendChild(newEle)

    newEle.addEventListener("click", () => {
        Sent.innerHTML = ""
        messages.style.display = "block"
        tx_area.focus()
        let set = newEle.textContent.split(" ")
        let user = accounts.find(e => set[0] == e.owner)
        if (user) {
            emptyAnimation.style.display = "none"
            message_to.value = user.phone;
            msg_with.textContent = `You are messaging with ${user.owner}`
            errors.textContent = ""
            show_message(Current_user, user)
        }
    })
}

function filter_messages(user1, user2, messages) {
    let solve = messages.filter(msg => {
        return msg.from == user1 && msg.to == user2 || msg.from == user2 && msg.to == user1;
    })
    console.log(messages);

    return solve
}

function show_message(receiver, sender) {
    let fil_msg = filter_messages(receiver.phone, sender.phone, receiver.messages)
    console.log(fil_msg);
    console.log(receiver.messages);

    console.log(receiver.messages);
    console.log(sender.messages);
    if (fil_msg != []) {
        fil_msg.forEach(e => {
            let newEle = document.createElement("div");
            newEle.innerHTML = e.msg;
            Sent.appendChild(newEle);
            setting = newEle
        })
    } else {
        Sent.innerHTML = ""
    }

}

back.addEventListener("click", () => {
    if (sign_form.style.display == "none") {
        sign_form.style.display = "grid"
    } else {
        sign_form.style.display = "none"
        mess.style.display = "block"
        try{
             greet.textContent = `HELLO ${Current_user.owner.toUpperCase()} WELCOME BACK`;
        }catch(error){
            greet.textContent = ""
        }
        back.style.display = "none"
    }
})
// localStorage.clear()

// let numb = [1,3,5,3,5,3,56,7,4];
// let num = numb.filter(e=>e<5)
// console.log(num);




