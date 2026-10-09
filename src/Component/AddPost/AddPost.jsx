import { Button, Form, Input, Textarea } from "@heroui/react";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { AuthorizedContext } from "../../Context/AuthorizedContext/AuthorizedContext";
import { Link } from "react-router-dom";

export default function AddPost() {
  
  const [isLoading, setIsLoading] = useState(false);

  const {token} = useContext(AuthorizedContext);

  const [image, setImage] = useState(null);
  const [isImage, setIsImage] = useState(false);
  const maxFileSize = 4000000;
  const fileAllowed = ["image/png", "image/jpeg", "image/jpg"]
  function previewImage(e) {
    setImage(URL.createObjectURL(e.target.files[0]));
  }
  function handleRemove() {
    setImage(null);
    setIsImage(false);
    resetField('image');
  }

  const schema = zod.object({
    body: zod.string().min(1,"Isn't allowed to be empty"),
    image: zod.json()
      .optional()
      .or(zod.any()
      .refine((files) => fileAllowed.includes(files?.[0]?.type), {
        message: "Only .jpg, .jpeg and .png formats are supported.",
      })
      .refine((files) => files?.[0]?.size <= maxFileSize, {
        message: "File size must be less than 4MB.",
      })),
  });

  const form = useForm({
    defaultValues: {
      body: "",
      image: "",
    },
    resolver:zodResolver(schema),
  });
  let { register, handleSubmit, formState, resetField, reset } = form;

  async function onSubmit(postData) {
    setIsLoading(true);
    let proccesdData = new FormData();
    proccesdData.append('body',postData.body);
    if (postData.image) {
        proccesdData.append('image',postData.image[0]);
    } else {
        proccesdData.image = {};
    }
    
    await axios.post('https://route-posts.routemisr.com/posts',
            proccesdData,
            {
                headers :{
                    token
                }
            }
        )
        .then((response)=>{
            setIsLoading(false);
            reset();
            handleRemove();
            toast.success(() => (
        <span className='text-success'>
      Go to
      <Button as={Link} to='/posts' variant="ghost" color="success" className='mx-1.5'>
      Posts 
      </Button>
      </span>
));
        })
        .catch((error)=>{
            setIsLoading(false);
            toast.error(error.response.data.message);
        })
  }

  return (
    <>
    <Toaster/>
    <div className="overflow-y-auto overflow-x-hidden w-full h-modal md:h-full flex justify-center items-center">
      <div className="relative p-4 w-full max-w-xl h-full md:h-auto">
        <div className="relative p-4 bg-white rounded-lg shadow  md:p-8">
          <div className="mb-4 text-sm font-light text-gray-500 ">
            <h3 className="mb-3 text-2xl font-bold text-gray-900 ">
              Create Post
            </h3>
            <Form id="postForm" onSubmit={handleSubmit(onSubmit)}>
              <Textarea
                isInvalid={Boolean(formState.errors.body)}
                errorMessage={formState?.errors?.body?.message}
                {...register("body")}
                className="w-full"
                placeholder="What's on your mind"
              />
              {isImage ? (
                <Input
                  {...register("image")}
                  onChange={(e) => previewImage(e)}
                  type="file"
                  className="w-full"
                />
              ) : (
                <></>
              )}
              {image ? (
                <img
                  src={image}
                  className="border-2 rounded-4xl shadow-2xl w-full sm:max-w-xs m-auto"
                />
              ) : (
                <></>
              )}
              {formState.errors?.image?<span className='bg-red-400 text-center text-white p-2.5 rounded-full m-auto'>{formState.errors?.image?.message}</span>:<></>}
            </Form>
          </div>
          <div className="flex justify-end items-center pt-0 space-y-4 sm:flex sm:space-y-0">
            <div className="space-y-4 sm:space-x-4 sm:flex sm:space-y-0">
              {isImage ? (
                <Button
                  onPress={() => handleRemove()}
                  color="danger"
                  variant="ghost"
                  isDisabled={isLoading}
                >
                  Remove Image
                </Button>
              ) : (
                <Button
                  onPress={() => setIsImage(true)}
                  color="primary"
                  variant="ghost"
                  isDisabled={isLoading}
                >
                  Add Image
                </Button>
              )}
              <Button
                form="postForm"
                type="submit"
                color="primary"
                variant="solid"
                isLoading={isLoading}
              >
                {isLoading?'Loading':'Post'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
