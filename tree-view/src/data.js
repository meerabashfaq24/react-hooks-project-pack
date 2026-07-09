const menus = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "Profile",
    to: "/profile",
    children: [
      {
        label: "Details",
        to: "details",
      },
      {
        label: "Location",
        to: "location",
        children: [
          {
            label: "India",
            to: "india",
          },
          {
            label: "USA",
            to: "usa",
          },
        ],
      },
    ],
  },
  {
    label: "Settings",
    to: "/settings",
    children: [
      {
        label: "Account",
        to: "account",
      },
      {
        label: "Security",
        to: "security",
      },
    ],
  },
  {
    label: "Logout",
    to: "/logout",
  },
];

export default menus;