import * as zod from "zod";

export  const Schema = zod.object({
  name: zod.string().nonempty('Name Is Required')
    .min(3, 'Name at Least Must Be 3 Characters')
    .max(20, 'Name at Most 10 Characters'),
  email: zod.string().nonempty("Email is required")
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Email is invalid"),
  password: zod.string().nonempty('Password Is Required')
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password Is Invalid"),
  rePassword: zod.string().nonempty('Re-password Is Required'),
  dateOfBirth: zod.coerce.date('Date is Required').refine((value) => {
    const userAge = value.getFullYear();
    const now = new Date().getFullYear();
    const diff = now - userAge;
    return diff >= 18;
  }, 'Age less than 18'),
  gender: zod.string().nonempty('Gender is Required')
}).refine((data) => data.password === data.rePassword, {
  path: ['rePassword'],
  message: 'Password and re-password do not match'
});

