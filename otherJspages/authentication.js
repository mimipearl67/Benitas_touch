let usersInfo = JSON.parse(localStorage.getItem("users")) || [];

const nameRegex = /^[a-zA-Z\s]{3,}$/

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/



const checkName = () => {
    let fullName = document.getElementById('full-name').value




    const nameValidate = nameRegex.test(fullName)
    if (fullName === "") {
        nameError.innerHTML = ''
    }
    else if (!nameValidate) {
        nameError.innerHTML = "Invalid Name"
    } else {
        nameError.innerHTML = ''
    }
    return nameValidate
}

const checkEmail = () => {
    let userEmail = document.getElementById('email').value

    const emailValidate = emailRegex.test(userEmail)
    if (userEmail === "") {
        emailError.innerHTML = ''
    }
    else if (!emailValidate) {
        emailError.innerHTML = "Invalid Email"
    } else {
        emailError.innerHTML = ''
    }

    return emailValidate
}

const checkPassword = () => {
    let userPassword = document.getElementById('password').value

    const password = userPassword

    const hasUppercase = /[A-Z]/.test(password)
    const hasLowercase = /[a-z]/.test(password)
    const hasNumber = /\d/.test(password)
    const hasSymbol = /[@$!%*?&]/.test(password)
    const hasLength = password.length >= 8

    if (password == '') {
        passwordError.innerHTML = ''
    }
    else {
        passwordError.innerHTML = `
    <p style="color: ${hasLength ? 'green' : 'red'}">
         At least 8 characters
    </p>

    <p style="color: ${hasUppercase ? 'green' : 'red'}">
         One uppercase letter (A-Z)
    </p>

    <p style="color: ${hasLowercase ? 'green' : 'red'}">
         One lowercase letter (a-z)
    </p>

    <p style="color: ${hasNumber ? 'green' : 'red'}">
         One number (0-9)
    </p>

    <p style="color: ${hasSymbol ? 'green' : 'red'}">
        One special character (@$!%*?&)
    </p>
`
    }

    return hasUppercase && hasLowercase && hasNumber && hasSymbol && hasLength
}

const checkConfirmPassword = () => {
    let userPassword = document.getElementById('password').value
    let confirmPassword = document.getElementById('confirm-password').value

    const passwordMatch = confirmPassword === userPassword

    let confirmPasswordError = document.getElementById('confirmPasswordError')

    if (confirmPassword === "") {
        confirmPasswordError.innerHTML = ""
    }
    else if (!passwordMatch) {
        confirmPasswordError.innerHTML = "Passwords do not match"
        confirmPasswordError.style.color = "red"
    }
    else {
        confirmPasswordError.innerHTML = "Passwords match "
        confirmPasswordError.style.color = "green"
    }

    return passwordMatch

}


const signUp = () => {
    let fullName = document.getElementById('full-name').value
    let userEmail = document.getElementById('email').value
    let userPassword = document.getElementById('password').value
    let confirmPassword = document.getElementById('confirm-password').value

    if (fullName.trim() == '' || userEmail.trim() == '' || userPassword.trim() == '' || confirmPassword.trim() == '') {
        errorDisplay.innerHTML = `<p style="color:red;">INPUT ALL FIELDS</p>`

        setTimeout(() => {
            errorDisplay.innerHTML = ''
        }, 5000);
    }
    else if (!checkName() || !checkEmail() || !checkPassword() || !checkConfirmPassword()) {
        return
    }
    else {
        loaderOverlay.style.display = 'flex'

        setTimeout(() => {

            let users = {
                fullName: fullName.trim(),
                userEmail: userEmail.trim(),
                userPassword: userPassword
            }

            usersInfo.push(users)
            localStorage.setItem("users", JSON.stringify(usersInfo))

            loaderOverlay.style.display = 'none'

            errorDisplay.innerHTML = `<p style="color:green;">ACCOUNT CREATED SUCCESSFULLY!</p>`

            window.location.href = "login.html"

        }, 2000);
    }
}


const logIn = () => {
    let loginEmail = document.getElementById('email').value
    let loginPassword = document.getElementById('password').value

    if (!loginEmail.trim() || !loginPassword.trim()) {
        loginError.innerHTML = `<p style ="color:red;"> INPUT ALL FIELDS </P>`
        setTimeout(() => {
            loginError.innerHTML = ""
        }, 5000);
    }
    else {
        const found = usersInfo.find(person => person.userEmail === loginEmail)
        if (found) {
            if (found.userPassword === loginPassword) {
                localStorage.setItem('currentUser', JSON.stringify(found))

                loaderOverlay.style.display = "flex"

                setTimeout(() => {
                    window.location.href = '../index.html'
                }, 2000);
            }
            else {
                loginError.innerHTML = `<p style ="color:red;"> INCORRECT PASSWORD </P>`
                setTimeout(() => {
                    loginError.innerHTML = ""
                }, 5000);
            }
        }
        else {
            loginError.innerHTML = `<p style ="color:red;"> EMAIL DOES NOT EXIST </P>`
            setTimeout(() => {
                loginError.innerHTML = ""
            }, 5000);
        }



    }


}
