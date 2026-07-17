import { useEffect, useState } from "react";
import ProfileForm from "../components/Dashboard/Profile/ProfileForm";
import { useForm } from "react-hook-form";
import ProfileButton from "../components/Dashboard/Profile/ProfileButton";
import PasswordChangeForm from "../components/Dashboard/Profile/PasswordChangeForm";
import useAuthContext from "../hooks/useAuthContext";


const Profile = () => {
    const [isEditing,setIsEditing]=useState(false);
    const {user,UpdateUserProfile}= useAuthContext();
    const {register,
            watch,
        setValue,
        handleSubmit,
        formState:{errors},}=useForm();
    
    useEffect(()=>{
        Object.keys(user).forEach((key)=>setValue(key,user[key]));
    },[user,setValue]);

    const onSubmit=async(data)=>{
        try{
            const profilePayload={
            first_name:data.first_name,
            last_name:data.last_name,
            address:data.address,
            phone_number:data.phone_number,
        };
        await UpdateUserProfile(profilePayload);
        alert("Your Profile Updated")
        }catch(error){
            console.log(error)
        }
    };

    return (
        <div className="card w-full max-w-2xl mx-auto bg-base-100 shadow-xl">
            <div className="card-body">
                <h2 className="card-title text-2xl mb-4 ">Profile Information</h2>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <ProfileForm register={register} errors={errors} isEditing={isEditing} />
                    <PasswordChangeForm errors={errors} register={register} isEditing={isEditing} watch={watch} />
                    <ProfileButton isEditing={isEditing} setIsEditing={setIsEditing} />
                </form>
            </div>

            
        </div>
    );
};

export default Profile;