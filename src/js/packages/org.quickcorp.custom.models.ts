"use strict";

import { Package, VO } from "qcobjects";

class ContactVO extends VO {
  first_name = "";
  last_name = "";
  address = "";
  postalCode = "";
  city = "";
  country = "";
  email = "";
  phone = "";
}

Package("org.quickcorp.custom.models", [
  ContactVO
]);
