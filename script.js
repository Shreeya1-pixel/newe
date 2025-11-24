// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Join Community Button and Form
const joinCommunityButton = document.getElementById('joinCommunityButton');
const joinCommunityFormWrapper = document.getElementById('joinCommunityFormWrapper');
const joinCommunityForm = document.getElementById('joinCommunityForm');
const joinEmailInput = document.getElementById('joinEmailInput');
const joinFormMessage = document.getElementById('joinFormMessage');
const joinCommunitySection = document.querySelector('.join-community-section');

// Show form when button is clicked - scroll to contact sign up form
if (joinCommunityButton) {
    joinCommunityButton.addEventListener('click', () => {
        const signUpSection = document.getElementById('contact');
        const signUpEmailInput = document.getElementById('signUpEmail');
        if (signUpSection) {
            signUpSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => {
                if (signUpEmailInput) {
                    signUpEmailInput.focus();
                }
            }, 500);
        }
    });
}

// Header Join Now button - scroll to contact sign up form
const headerJoinButton = document.querySelector('.header-join-button');
if (headerJoinButton) {
    headerJoinButton.addEventListener('click', () => {
        const signUpSection = document.getElementById('contact');
        const signUpEmailInput = document.getElementById('signUpEmail');
        if (signUpSection) {
            signUpSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => {
                if (signUpEmailInput) {
                    signUpEmailInput.focus();
                }
            }, 500);
        }
    });
}

if (joinCommunityForm) {
    joinCommunityForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = joinEmailInput.value.trim();
        const submitButton = joinCommunityForm.querySelector('.join-submit-button');
        const buttonText = submitButton.querySelector('.join-button-text');
        const buttonLoader = submitButton.querySelector('.join-button-loader');
        
        // Validate email
        if (!email || !isValidEmail(email)) {
            showJoinMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Disable button and show loader
        submitButton.disabled = true;
        buttonText.style.display = 'none';
        buttonLoader.style.display = 'inline';
        
        try {
            const response = await fetch('/api/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showJoinMessage('Thank you! We\'ll be in touch soon.', 'success');
                joinCommunityForm.reset();
            } else {
                showJoinMessage(data.message || 'Something went wrong. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showJoinMessage('Network error. Please try again later.', 'error');
        } finally {
            // Re-enable button
            submitButton.disabled = false;
            buttonText.style.display = 'inline';
            buttonLoader.style.display = 'none';
        }
    });
}

function showJoinMessage(message, type) {
    joinFormMessage.textContent = message;
    joinFormMessage.className = `join-form-message ${type}`;
    joinFormMessage.style.display = 'block';
    
    // Auto-hide error messages after 5 seconds
    if (type === 'error') {
        setTimeout(() => {
            joinFormMessage.style.display = 'none';
        }, 5000);
    }
}

// Sign Up Form (Ready to Join Section)
const signUpForm = document.getElementById('signUpForm');
const signUpEmailInput = document.getElementById('signUpEmail');
const signUpFormMessage = document.getElementById('signUpFormMessage');

if (signUpForm) {
    signUpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = signUpEmailInput.value.trim();
        const submitButton = signUpForm.querySelector('.sign-up-submit-button');
        const buttonText = submitButton.querySelector('.sign-up-button-text');
        const buttonLoader = submitButton.querySelector('.sign-up-button-loader');
        
        // Validate email
        if (!email || !isValidEmail(email)) {
            showSignUpMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Disable button and show loader
        submitButton.disabled = true;
        buttonText.style.display = 'none';
        buttonLoader.style.display = 'inline';
        
        try {
            const response = await fetch('/api/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showSignUpMessage('Thank you! We\'ll be in touch soon.', 'success');
                signUpForm.reset();
            } else {
                showSignUpMessage(data.message || 'Something went wrong. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showSignUpMessage('Network error. Please try again later.', 'error');
        } finally {
            // Re-enable button
            submitButton.disabled = false;
            buttonText.style.display = 'inline';
            buttonLoader.style.display = 'none';
        }
    });
}

function showSignUpMessage(message, type) {
    signUpFormMessage.textContent = message;
    signUpFormMessage.className = `sign-up-form-message ${type}`;
    signUpFormMessage.style.display = 'block';
    
    // Auto-hide error messages after 5 seconds
    if (type === 'error') {
        setTimeout(() => {
            signUpFormMessage.style.display = 'none';
        }, 5000);
    }
}

// Partner Form
const partnerForm = document.getElementById('partnerForm');
const partnerFormMessage = document.getElementById('partnerFormMessage');

if (partnerForm) {
    partnerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            orgName: document.getElementById('orgName').value.trim(),
            contactPerson: document.getElementById('contactPerson').value.trim(),
            email: document.getElementById('partnerEmail').value.trim(),
            phone: document.getElementById('partnerPhone').value.trim(),
        };
        
        // Validate email
        if (!formData.email || !isValidEmail(formData.email)) {
            showPartnerMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Validate all fields
        if (!formData.orgName || !formData.contactPerson || !formData.phone) {
            showPartnerMessage('Please fill in all fields', 'error');
            return;
        }
        
        const submitButton = partnerForm.querySelector('.partner-submit-button');
        const originalText = submitButton.textContent;
        
        // Disable button and show loading
        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';
        
        try {
            const response = await fetch('/api/partner', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showPartnerMessage('Thank you! We\'ll be in touch soon.', 'success');
                partnerForm.reset();
            } else {
                showPartnerMessage(data.message || 'Something went wrong. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showPartnerMessage('Network error. Please try again later.', 'error');
        } finally {
            // Re-enable button
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}

function showPartnerMessage(message, type) {
    partnerFormMessage.textContent = message;
    partnerFormMessage.className = `form-message ${type}`;
    partnerFormMessage.style.display = 'block';
    
    // Auto-hide error messages after 5 seconds
    if (type === 'error') {
        setTimeout(() => {
            partnerFormMessage.style.display = 'none';
        }, 5000);
    }
}

// Join the Waitlist button - scroll to contact sign up form
const eventWaitlistButton = document.querySelector('.event-waitlist-button');
if (eventWaitlistButton) {
    eventWaitlistButton.addEventListener('click', () => {
        const signUpSection = document.getElementById('contact');
        const signUpEmailInput = document.getElementById('signUpEmail');
        if (signUpSection) {
            signUpSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => {
                if (signUpEmailInput) {
                    signUpEmailInput.focus();
                }
            }, 500);
        }
    });
}

