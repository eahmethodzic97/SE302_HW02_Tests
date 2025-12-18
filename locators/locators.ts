// locators.ts
export const HomePageLocators = {
  firstProductButton: 'a.addItem[data-id="1"]',
  basketName: /basket/i,
  basketCount: '#basketCount',
  card: '.card',
  rootURL: '/',
};

export const LoginPageLocators = {
  loginButton: 'button[type="submit"]',
  inputPassword: 'input[type="password"]',
  inputEmail: 'input[type="email"]',
  loginURL: '/login',
  validCredentials: {
    email: "valid@test.com",
    password: 'validpassword'
  },
  emptyCredentials: {
    email: '',
    password: ''
  },
  expectValidLoginText: 'Welcome back test@user.com',
  expectInvalidEmailText: 'Please enter a valid email address.',
  expectInvalidPasswordText: 'Please enter a valid password.',
  passwordFieldAttribute: 'type',
  PasswordFieldType: 'password',
};

export const TestLocators = {
  sweetshopURL: /sweetshop/,
  rootLink: 'a[href="/"]',
  basketLink: 'a[href="/basket"]',
  expectRootURL: /\/$/,
  expectBasketURL: /\/basket/,
};
