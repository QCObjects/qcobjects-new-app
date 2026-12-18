#!/usr/bin/env node
/* eslint-disable no-undef */

const {
  Class,
  ClassFactory,
  New,
  Component,
  Effect,
  logger,
  global
} = require("qcobjects");
const { NotificationComponent } = require("qcobjects-sdk");
const packageConfig = require("../package.json");
const packageLock = require("../package-lock.json");

describe("QCObjects Main Test", function () {
  it("Class Declaration Test Spec", function () {
    const Main = Class("Main", Object, {});

    expect(Main).toEqual(ClassFactory("Main"));
    logger.debug("Class Declaration Test Spec... OK");
  });

  it("Main intance Test Spec", function () {
    const Main = ClassFactory("Main");
    const __main__ = New(Main, {});
    expect(typeof __main__.__instanceID).toEqual("number");
    expect(typeof __main__.__classType).toEqual("string");
    logger.debug("Main intance Test Spec... OK");
  });

  it("Existence of Component Class", function () {
    expect(Component).toEqual(ClassFactory("Component"));
    logger.debug("Existence of Component Class... OK");
  });

  it("Existence of Effect Class", function () {
    expect(Effect).toEqual(ClassFactory("Effect"));
    logger.debug("Existence of Effect Class... OK");
  });

  it("global exposes QCObjects classes (shared context)", function () {
    // global is the shared context (== _top); classes are consumed via direct
    // import or ClassFactory since core 2.7.0 deduped the ambient global.
    expect(typeof global).toEqual("object");
    expect(typeof global.Class).toEqual("function");
    expect(ClassFactory("Component")).toEqual(Component);
    expect(typeof Component).toEqual("function");
    logger.debug("global as QCObjects global... OK");
  });

  it("Existence of QCObjects SDK", function () {
    expect(typeof require("qcobjects-sdk")).toEqual("object");
    expect(typeof NotificationComponent).toEqual("function");
    logger.debug("Existence of QCObjects SDK... OK");
  });

  it("keeps the optional Admin and SQLite dependency chain out of the default template", function () {
    expect(packageConfig.dependencies["qcobjects-admin"]).toBeUndefined();
    expect(packageConfig.dependencies["qcobjects-admin-lib-db-sqlite3"]).toBeUndefined();
    expect(packageConfig.overrides?.["qcobjects-admin-lib-db-sqlite3"]).toBeUndefined();
    expect(packageLock.packages[""].dependencies["qcobjects-admin"]).toBeUndefined();
    expect(packageLock.packages[""].overrides?.["qcobjects-admin-lib-db-sqlite3"]).toBeUndefined();
    expect(packageLock.packages["node_modules/qcobjects-admin"]).toBeUndefined();
    expect(packageLock.packages["node_modules/qcobjects-admin-lib-db-sqlite3"]).toBeUndefined();
    expect(packageLock.packages["node_modules/sqlite3"]).toBeUndefined();
  });

  it("keeps Lighthouse and its audit-only dependencies on demand", function () {
    expect(packageConfig.devDependencies.lighthouse).toBeUndefined();
    expect(packageConfig.scripts.lighthouse).toContain("npx --yes lighthouse@12.8.2");
    expect(packageLock.packages["node_modules/lighthouse"]).toBeUndefined();
    expect(packageLock.packages["node_modules/parse-cache-control"]).toBeUndefined();
    expect(packageLock.packages["node_modules/import-in-the-middle"]).toBeUndefined();
  });
});