import React, { useEffect, useState } from "react";
import { isFetchWalletInstalled } from "../api/auth";
import OnePageQuizPage from "./one-page-quiz";

const NotLoggedInPage = () => {
  return (
    <div className="!text-center">
      <h2>Login Required</h2>
      <h3>Please authenticate your Fetch Wallet before taking the exam.</h3>
    </div>
  );
};

const ExtensionNotInstalled = () => {
  return (
    <div>
      <div className="text-center my-4 text-xl font-bold">
        Fetch Wallet Not Installed
      </div>
      <div className="text-center">
        In order to take the exam you must first log in via the
        <a className="text-blue-500 ml-1" href="https://get.fetch.ai/wallet">
          Fetch Wallet
        </a>
        . Please download it to proceed
      </div>
    </div>
  );
};

function watchAnyObject(
  object = {},
  methods = [],
  callbackBefore = function () {},
  callbackAfter = function () {}
) {
  for (let method of methods) {
    const original = object[method].bind(object);
    const newMethod = function (...args) {
      callbackBefore(method, ...args);
      const result = original.apply(null, args);
      callbackAfter(method, result, ...args);
      return result;
    };
    object[method] = newMethod.bind(object);
  }
}

const Exam = () => {
  const [walletAddress, setWalletAddress] = useState("");
  const [isRenderComponents, setIsRenderComponents] = useState(false);

  useEffect(() => {
    if (walletAddress !== "") setIsRenderComponents(true);
  }, [walletAddress]);

  useEffect(() => {
    setWalletAddress(JSON.parse(window.localStorage.getItem("walletAddress")));
  }, []);

  useEffect(() => {
    watchAnyObject(
      window.localStorage,
      ["setItem", "getItem", "removeItem"],
      (method, key, value) => {
        if (method === "setItem") {
          if (key === "walletAddress") {
            setWalletAddress(value);
          }
        }
        if (method === "removeItem") {
          if (key === "walletAddress") {
            setWalletAddress(undefined);
          }
        }
      },
      (method, result, key) => {
        if (method === "getItem") {
          if (key === "walletAddress") {
            setWalletAddress(result);
          }
        }
      }
    );
  }, [window.localStorage]);

  if (!isRenderComponents) {
    return <></>;
  }

  if (!isFetchWalletInstalled()) {
    // handle the error cases
    return <ExtensionNotInstalled />;
  } else if (!walletAddress) {
    return <NotLoggedInPage />;
  }

  return <OnePageQuizPage />;
};

export default Exam;
