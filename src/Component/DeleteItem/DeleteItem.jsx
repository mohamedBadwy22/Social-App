import React, { useContext, useState } from "react";
import { IoTrashBinSharp } from "react-icons/io5";
import {
  Modal,
  ModalContent,
  ModalBody,
  useDisclosure,
  Button,
} from "@heroui/react";
import axios from "axios";
import { AuthorizedContext } from "../../Context/AuthorizedContext/AuthorizedContext";

export default function DeleteItem({ id, from }) {
  let { token } = useContext(AuthorizedContext);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  async function deleteItem() {
    setIsLoading(true);
    await axios
      .delete(`https://linked-posts.routemisr.com/${from}/${id}`, {
        headers: {
          token,
        },
      })
      .then((response) => {
        location.reload();
      })
      .catch((error) => {
        setIsLoading(false);
        setIsError(true);
        setError(error.response.data.message);
      });
  }

  return (
    <>
      <div className="text-tiny hover:bg-danger-500 rounded-full p-1.5 cursor-pointer text-danger-500 hover:text-white">
        <div
          onClick={() => onOpen()}
          className="flex justify-center items-center text-medium"
        >
          <IoTrashBinSharp className="me-1" />
          Delete
        </div>
      </div>

      <Modal
        classNames={{
          wrapper: "z-[100001]",
          backdrop: "z-[100000]",
          closeButton: "z-[100000]",
        }}
        placement="center"
        size="xs"
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalBody>
                {isError ? (
                  <div className="m-2.5 text-center">
                    <svg
                      className="mx-auto mb-4 text-gray-400 w-12 h-12"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 20 20"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                    <h3 className="mb-5 text-lg font-normal text-gray-500 ">
                      Something Went Wrong. <br />
                      <span className="capitalize text-danger-500">
                        {error}
                      </span>
                    </h3>
                    <button
                      onClick={() => {
                        onClose();
                        setIsError(false);
                      }}
                      data-modal-hide="popup-modal"
                      type="button"
                      className="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="m-2.5 text-center">
                    <svg
                      className="mx-auto mb-4 text-gray-400 w-12 h-12"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 20 20"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                    <h3 className="mb-5 text-lg font-normal text-gray-500 ">
                      Are you sure you want to delete this{" "}
                      {from === "posts" ? "post" : "comment"}?
                      <br />
                      <span className="capitalize text-warning-300">
                        note : page will be refreshed
                      </span>
                    </h3>
                    <div className="flex justify-center items-center">
                      <Button
                        isDisabled={isLoading}
                        isLoading={isLoading}
                        onPress={() => deleteItem()}
                        data-modal-hide="popup-modal"
                        type="button"
                        className="text-white bg-red-600 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center"
                      >
                        Yes, I'm sure
                      </Button>
                      <Button
                        isDisabled={isLoading}
                        onPress={() => onClose()}
                        data-modal-hide="popup-modal"
                        type="button"
                        className="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100"
                      >
                        No, cancel
                      </Button>
                    </div>
                  </div>
                )}
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
