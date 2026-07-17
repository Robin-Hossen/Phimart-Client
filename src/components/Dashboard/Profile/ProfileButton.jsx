

const ProfileButton = ({isEditing,setIsEditing,isSubmitting}) => {
    return (
        <div className="flex justify-center pt-4">
            {isEditing?(
                <div >
                    <button type="submit" disabled={isSubmitting} className="btn btn-primary px-8 " >{isSubmitting? "Saving":"Save changes"}</button>
                    <button type="button" className="btn btn-outline mx-2 "onClick={()=>setIsEditing(false)} >Cancel</button>

                </div>
            ):(
                <button 
                type="button" 
                className="btn btn-primary px-8 " 
                onClick={()=>setIsEditing(true)}
            >
            Edit Profile
            </button>
            )}
            
        </div>
    );
};

export default ProfileButton;