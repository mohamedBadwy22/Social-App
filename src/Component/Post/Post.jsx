import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Avatar,
  Button,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Divider,} from "@heroui/react";
import { useContext, useState } from "react";
import { FaComment } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/react";
import AddComment from "../AddComment/AddComment";
import Comments from "../Comments/Comments";
import { SlOptionsVertical } from "react-icons/sl";
import DeleteItem from "../DeleteItem/DeleteItem";
import { MdModeEditOutline } from "react-icons/md";
import { CurrentUser } from "../../Context/CurrentUser/CurrentUser";

export default function Post({ post }) {
  const [isFollowed, setIsFollowed] = useState(false);
  const { currentUserData } = useContext(CurrentUser);
  const { isOpen, onOpen, onClose} = useDisclosure();
  const [isCommentAdded, setIsCommentAdded] = useState(false);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false)

  
  return (
    <>
      <Card className="max-w-[540px] min-w-xs my-6 pb-4" id={post?._id}>
        <CardHeader className="justify-between">
          <div className="flex gap-5">
            <Avatar isBordered radius="full" size="md" src={post.user.photo} />
            <div className="flex flex-col gap-1 items-start justify-center">
              <h4 className="text-small font-semibold leading-none text-default-600">
                {post.user.name}
              </h4>
              <h5 className="text-small tracking-tight text-default-400">
                {post.createdAt.substring(0, 10)}
              </h5>
            </div>
          </div>
          <div>
            {post?.user?._id === currentUserData?._id ? (
              <Popover placement="right-start">
                <PopoverTrigger >
                  <SlOptionsVertical className="inline m-1.5 cursor-pointer" />
                </PopoverTrigger>
                <PopoverContent >
                  <div className="px-1 py-2">
                    <div className="text-small font-bold m-1.5">Options</div>
                    <DeleteItem id={post._id} from={"posts"} />
                    <div className="hover:bg-warning-500 rounded-full p-1.5 cursor-pointer text-warning-500 hover:text-white flex justify-center items-center text-medium">
                      <MdModeEditOutline className="me-1" />
                      Update{" "}
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            ) : (
              <Button
                className={
                  isFollowed
                    ? "bg-gray-300 text-foreground border-default-200"
                    : ""
                }
                color="primary"
                radius="full"
                size="sm"
                variant={isFollowed ? "bordered" : "solid"}
                onPress={() => setIsFollowed(!isFollowed)}
              >
                {isFollowed ? "Pending" : "Add Friend"}
              </Button>
            )}
          </div>
        </CardHeader>

        <CardBody className="px-3 mb-4 py-0 text-small text-default-400">
          <p className="text-black">{post.body}</p>
          {post.image ? (
            <img onClick={()=>setIsPhotoOpen(true)} src={post.image} className="mt-6 hover:cursor-pointer" />
          ) : (
            <></>
          )}
        </CardBody>

        <Divider />

        <CardFooter className="flex justify-around">
          <div className="flex gap-2 hover:underline hover:cursor-pointer">
            <button
              onClick={() => onOpen()}
              className=" text-default-400 text-small"
            >
              <span className="font-semibold text-default-400 text-small">
                {post.comments?.length}{" "}
              </span>
              Comment <FaComment className="inline mb-1" />
            </button>
          </div>
          <Divider orientation="vertical" />
          <div className="flex gap-1 hover:underline hover:cursor-pointer">
            <p className="text-default-400 text-small">
              <span className="font-semibold text-default-400 text-small">
                97.1K{" "}
              </span>
              Share <FaShare className="inline mb-1" />
            </p>
          </div>
        </CardFooter>
      </Card>

      <Modal
        placement="center"
        scrollBehavior="inside"
        backdrop="opaque"
        isOpen={isOpen}
        onClose={onClose}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Comments
              </ModalHeader>

              <ModalBody className="bg-white">
                <Comments
                  postId={post._id}
                  key={post._id}
                  isCommentAdded={isCommentAdded}
                  setIsCommentAdded={setIsCommentAdded}
                />
              </ModalBody>

              <ModalFooter>
                <AddComment
                  postId={post._id}
                  key={post._id}
                  setIsCommentAdded={setIsCommentAdded}
                />
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      <Modal isOpen={isPhotoOpen} placement="center" size="xl" className="max-h-11/12 overflow-y-visible"
      classNames={{
          backdrop: "bg-linear-to-t from-zinc-900 to-zinc-900/10 backdrop-opacity-20",
          closeButton:'hidden',
          base:'bg-transparent shadow-2xs border-0 p-0 m-0 '
        }}
      >
        <ModalContent>
              <ModalBody>
                <img src={post?.image}/>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="solid" onPress={()=>setIsPhotoOpen(false)}>
                  Close
                </Button>
              </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
