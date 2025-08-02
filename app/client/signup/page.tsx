"use client";

import { User, zuserSchema } from "@/utils/schemas/userSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(zuserSchema),
  });
  const onSubmitHandler = (data: User) => {
    console.log(data);
  };
  return (
    <form onSubmit={handleSubmit(onSubmitHandler)}>
      <input type="name" placeholder="User Name" {...register("username")} />
      <p>{errors.username?.message}</p>
      <input type="email" placeholder="Email" {...register("email")}></input>
      <p>{errors.email?.message}</p>
      <input type="password" placeholder="Password" {...register("password")} />
      <p>{errors.password?.message}</p>
      <input
        type="password"
        placeholder="ConfirmPassword"
        {...register("confirmPassword")}
      ></input>
      <p>{errors.confirmPassword?.message}</p>
      <input type="submit"></input>
    </form>
  );
}
