import MainSection from "@/components/MainSection";
import PageHeader from "@/components/PageHeader";
import SettingProfileContent from "@/components/PageMainContent/SettingProfileContent";

export const metadata = {
  title: "Settings",
};

function Button() {
  return (
    <button className="cursor-pointer text-surface active:scale-95 transition-all duration-300 bg-teal-primary font-inter font-semibold max-md:text-sm px-4.5 py-2.75 rounded-xl hover:bg-teal-hover">
      Save changes
    </button>
  );
}

function page() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your profile, security, and plan."
      >
        <Button />
      </PageHeader>
      <SettingProfileContent />
      <MainSection title="Security"></MainSection>
      <MainSection title="Plan">
        <div className="font-inter px-4 h-13 border-t border-border flex items-center justify-between">
          <p className="text-Ink font-medium text-[13px]">Current plan</p>
          <input
            readOnly
            value={"Free · 150 MB"}
            type="text"
            className="text-Ink border-border bg-surface border rounded-lg px-2 h-8.5 w-60 outline-none text-xs cursor-default"
          />
        </div>
      </MainSection>
    </>
  );
}

export default page;
