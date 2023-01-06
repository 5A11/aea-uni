const formatQuizTitle = (string_) => {
  return string_.replace(
    /`(.+?)`/g,
    "<code class='bg-[#ececef] text-[#1f1e24] rounded-md py-[2px] px-[4px] font-mono text-sm'>$1</code>"
  );
};

export default formatQuizTitle;
