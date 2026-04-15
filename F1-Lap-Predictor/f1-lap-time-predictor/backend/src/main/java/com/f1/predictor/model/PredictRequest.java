package com.f1.predictor.model;

public class PredictRequest {
  private String circuitId;
  private String compoundId;
  private String teamId;
  private String driverName;
  private int fuel;
  private int lap;
  private int tireAge;
  private int trackTemp;
  private int airTemp;
  private int humidity;
  private int wind;
  private int downforce;
  private int brakeBalance;

  public String getCircuitId() {
    return circuitId;
  }

  public void setCircuitId(String circuitId) {
    this.circuitId = circuitId;
  }

  public String getCompoundId() {
    return compoundId;
  }

  public void setCompoundId(String compoundId) {
    this.compoundId = compoundId;
  }

  public String getTeamId() {
    return teamId;
  }

  public void setTeamId(String teamId) {
    this.teamId = teamId;
  }

  public String getDriverName() {
    return driverName;
  }

  public void setDriverName(String driverName) {
    this.driverName = driverName;
  }

  public int getFuel() {
    return fuel;
  }

  public void setFuel(int fuel) {
    this.fuel = fuel;
  }

  public int getLap() {
    return lap;
  }

  public void setLap(int lap) {
    this.lap = lap;
  }

  public int getTireAge() {
    return tireAge;
  }

  public void setTireAge(int tireAge) {
    this.tireAge = tireAge;
  }

  public int getTrackTemp() {
    return trackTemp;
  }

  public void setTrackTemp(int trackTemp) {
    this.trackTemp = trackTemp;
  }

  public int getAirTemp() {
    return airTemp;
  }

  public void setAirTemp(int airTemp) {
    this.airTemp = airTemp;
  }

  public int getHumidity() {
    return humidity;
  }

  public void setHumidity(int humidity) {
    this.humidity = humidity;
  }

  public int getWind() {
    return wind;
  }

  public void setWind(int wind) {
    this.wind = wind;
  }

  public int getDownforce() {
    return downforce;
  }

  public void setDownforce(int downforce) {
    this.downforce = downforce;
  }

  public int getBrakeBalance() {
    return brakeBalance;
  }

  public void setBrakeBalance(int brakeBalance) {
    this.brakeBalance = brakeBalance;
  }
}
