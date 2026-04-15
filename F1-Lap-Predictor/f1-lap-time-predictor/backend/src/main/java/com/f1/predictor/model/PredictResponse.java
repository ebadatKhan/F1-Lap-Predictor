package com.f1.predictor.model;

public class PredictResponse {
  private double time;
  private double s1;
  private double s2;
  private double s3;
  private double vsPole;
  private double fuelEffect;
  private double tireDeg;

  public PredictResponse() {
  }

  public PredictResponse(double time, double s1, double s2, double s3, double vsPole, double fuelEffect, double tireDeg) {
    this.time = time;
    this.s1 = s1;
    this.s2 = s2;
    this.s3 = s3;
    this.vsPole = vsPole;
    this.fuelEffect = fuelEffect;
    this.tireDeg = tireDeg;
  }

  public double getTime() {
    return time;
  }

  public void setTime(double time) {
    this.time = time;
  }

  public double getS1() {
    return s1;
  }

  public void setS1(double s1) {
    this.s1 = s1;
  }

  public double getS2() {
    return s2;
  }

  public void setS2(double s2) {
    this.s2 = s2;
  }

  public double getS3() {
    return s3;
  }

  public void setS3(double s3) {
    this.s3 = s3;
  }

  public double getVsPole() {
    return vsPole;
  }

  public void setVsPole(double vsPole) {
    this.vsPole = vsPole;
  }

  public double getFuelEffect() {
    return fuelEffect;
  }

  public void setFuelEffect(double fuelEffect) {
    this.fuelEffect = fuelEffect;
  }

  public double getTireDeg() {
    return tireDeg;
  }

  public void setTireDeg(double tireDeg) {
    this.tireDeg = tireDeg;
  }
}
