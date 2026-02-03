export async function modalFeedback() {
    const modal = document.querySelector('.modalFeedback');
    const form = document.querySelector('.questions__form');
    createValidationErrors();
    setTimeout(() => {
        const checkboxError = document.querySelector('.validation-error--checkbox');
        console.log('После createValidationErrors():');
        console.log('- Элемент ошибки:', checkboxError);
        console.log('- Его стили:', checkboxError ? {
            display: checkboxError.style.display,
            color: checkboxError.style.color,
            computedDisplay: window.getComputedStyle(checkboxError).display
        } : 'нет элемента');
    }, 100); 

    modal.addEventListener('click', (e) => {
        if (e.target.classList.contains('modalFeedback__close') || e.target === modal) {
            modal.classList.remove('modalFeedback--active');
        }
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        clearValidationErrors();

        const nameValid = validateName();     
        const emailValid = validateEmail();   
        const checkboxValid = validateCheckbox(); 
       
        if (!nameValid || !emailValid || !checkboxValid) {
            return;
        }

        try {
            
            const submitBtn = form.querySelector('.questions__btn');
         
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Отправка...';
            
            submitBtn.disabled = true;

          
            const formData = {
                
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value,
                
                agree: document.getElementById('agree').checked
            };

            
            const response = await fetch('https://httpbin.org/post', {
                method: 'POST', 
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
               
                const result = await response.json();
          
                console.log('Форма успешно отправлена:', result);

               
                await showSuccessModal(modal);

               
                form.reset();
            } else {
                
                throw new Error(`HTTP ошибка: ${response.status}`);
            }

        } catch (error) {
            
            console.error('Ошибка при отправке формы:', error);
        
            await showErrorModal(modal);
        } finally {
          
            const submitBtn = form.querySelector('.questions__btn');
            if (submitBtn) {
                submitBtn.textContent = 'Отправить заявку';
                submitBtn.disabled = false;
            }
        }
    });
}

function createValidationErrors() {
    const nameError = document.createElement('span');
    nameError.className = 'validation-error validation-error--name';

    nameError.style.display = 'none'; 
    nameError.style.color = '#ff4d4d'; 
    nameError.style.fontSize = '12px'; 
    nameError.style.marginTop = '5px';
    nameError.style.width = '100%';

    const nameInput = document.getElementById('name');
  
    if (nameInput && nameInput.parentNode) {
        
        nameInput.parentNode.appendChild(nameError);
    }

   
    const emailError = document.createElement('span');
    emailError.className = 'validation-error validation-error--email';
    emailError.style.display = 'none';
    emailError.style.color = '#ff4d4d';
    emailError.style.fontSize = '12px';
    emailError.style.marginTop = '5px';
    emailError.style.width = '100%';

    const emailInput = document.getElementById('email');
    if (emailInput && emailInput.parentNode) {
        emailInput.parentNode.appendChild(emailError);
    }

    const checkboxError = document.querySelector('.validation-error--checkbox');
    if (checkboxError) {
        
        checkboxError.style.color = '#ff4d4d';
        checkboxError.style.fontSize = '12px';
        checkboxError.style.marginTop = '5px';
        checkboxError.style.width = '100%';
        checkboxError.style.textAlign = 'left'; 
        checkboxError.style.display = 'none';

        
        checkboxError.style.visibility = 'hidden';
        checkboxError.style.opacity = '0';
        
        checkboxError.style.transition = 'opacity 0.3s ease, visibility 0.3s ease';

        
        console.log('Элемент ошибки чекбокса создан/найден:', checkboxError);
        console.log('Родитель элемента:', checkboxError.parentElement);
        console.log('Положение в DOM:', checkboxError.parentElement ? 'В DOM' : 'Нет в DOM');
    } else {
       
        console.error('Элемент .validation-error--checkbox не найден после добавления в HTML!');
    }
}


function validateCheckbox() {
    
    const checkbox = document.getElementById('agree');
    const checkboxError = document.querySelector('.validation-error--checkbox');

    if (!checkbox) {
        console.error('Чекбокс с id="agree" не найден');
        return false; 
    }

    if (!checkboxError) {
        console.error('Элемент для отображения ошибки чекбокса не найден');
        return false;
    }

    
    if (!checkbox.checked) {
        checkboxError.textContent = 'Согласие обязательно для отправки формы';

        checkboxError.style.display = 'block'; 
        checkboxError.style.visibility = 'visible'; 
        checkboxError.style.opacity = '1'; 
        checkboxError.style.position = 'relative'; 
        checkboxError.style.zIndex = '10'; 

        
        console.log('Ошибка чекбокса показана:', {
            text: checkboxError.textContent,
            display: checkboxError.style.display,
            computedDisplay: window.getComputedStyle(checkboxError).display,
            visibility: checkboxError.style.visibility,
            opacity: checkboxError.style.opacity
        });

        return false; 
    } else {
       
        checkboxError.style.display = 'none';
        checkboxError.style.visibility = 'hidden';
        checkboxError.style.opacity = '0';

        return true;
    }
}


function clearValidationErrors() {
    
    
    const errors = document.querySelectorAll('.validation-error');

errors.forEach(error => {
    error.textContent = '';
    error.style.display = 'none';
});
}

function validateName() {
    const nameInput = document.getElementById('name');
    const nameError = document.querySelector('.validation-error--name');
    const nameValue = nameInput.value.trim();

    if (nameValue.length === 0) {
        if (nameError) {
            nameError.textContent = 'Введите ваше имя';
            nameError.style.display = 'block';
        }
        return false;
    }

    if (nameValue.length < 2) {
        if (nameError) {
            nameError.textContent = 'Имя должно содержать минимум 2 символа';
            nameError.style.display = 'block';
        }
        return false;
    }

    if (nameValue.length > 20) {
        if (nameError) {
            nameError.textContent = 'Имя должно содержать не более 20 символов';
            nameError.style.display = 'block';
        }
        return false;
    }

    return true;
}

function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.querySelector('.validation-error--email');
    const emailValue = emailInput.value.trim();

    if (emailValue.length === 0) {
        if (emailError) {
            emailError.textContent = 'Введите вашу почту';
            emailError.style.display = 'block';
        }
        return false;
    }

    if (!emailValue.includes('@') || !emailValue.includes('.')) {
        if (emailError) {
            emailError.textContent = 'Введите корректный email адрес';
            emailError.style.display = 'block';
        }
        return false;
    }

    return true;
}

async function showSuccessModal(modal) {
    const useElement = modal.querySelector('.modalFeedback__icon-done use');

    if (useElement) {
        useElement.setAttributeNS('http://www.w3.org/1999/xlink', 'href', 'images/sprite.svg#icon-done');
    }

    const title = modal.querySelector('.modalFeedback__title');
    if (title) {
        title.textContent = 'Благодарим за обращение!';
    }

    const text = modal.querySelector('.modalFeedback__text');
    if (text) {
        text.textContent = 'Мы получили вашу заявку и свяжемся с вами в ближайшее время';
    }

    modal.classList.add('modalFeedback--active');
    await new Promise(resolve => setTimeout(resolve, 100));
}

async function showErrorModal(modal) {
    const useElement = modal.querySelector('.modalFeedback__icon-done use');

    if (useElement) {
        useElement.setAttributeNS('http://www.w3.org/1999/xlink', 'href', 'images/sprite.svg#icon-red');
    }

    const title = modal.querySelector('.modalFeedback__title');
    if (title) {
        title.textContent = 'Не удалось отправить обращение';
    }

    const text = modal.querySelector('.modalFeedback__text');
    if (text) {
        text.textContent = 'Что-то пошло не так, попробуйте отправить форму еще раз. Если ошибка повторится — свяжитесь со службой поддержки.';
    }

    modal.classList.add('modalFeedback--active');
    await new Promise(resolve => setTimeout(resolve, 100));
}