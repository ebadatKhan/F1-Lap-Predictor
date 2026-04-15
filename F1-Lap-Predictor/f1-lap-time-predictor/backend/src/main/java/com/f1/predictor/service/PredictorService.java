package com.f1.predictor.service;

import com.f1.predictor.model.PredictRequest;
import com.f1.predictor.model.PredictResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PredictorService {
  private static final List<Circuit> CIRCUITS = List.of(
    new Circuit("bah", "Bahrain", 91.5, 28.2, 38.4, 24.9, "technical"),
    new Circuit("jed", "Jeddah", 89.2, 27.1, 37.8, 24.3, "street"),
    new Circuit("aus", "Melbourne", 80.2, 25.1, 32.8, 22.3, "street"),
    new Circuit("esp", "Barcelona", 82.3, 23.4, 36.8, 22.1, "technical"),
    new Circuit("mon", "Monaco", 74.1, 20.2, 31.8, 22.1, "street"),
    new Circuit("gbr", "Silverstone", 88.3, 25.8, 37.4, 25.1, "power"),
    new Circuit("ita", "Monza", 81.0, 26.3, 28.9, 25.8, "power"),
    new Circuit("sgp", "Singapore", 100.9, 32.8, 41.4, 26.7, "street"),
    new Circuit("jpn", "Suzuka", 91.3, 28.7, 36.4, 26.2, "technical")
  );

  private static final List<Compound> COMPOUNDS = List.of(
    new Compound("S", "Soft", 0.14, 1.0),
    new Compound("M", "Medium", 0.08, 0.97),
    new Compound("H", "Hard", 0.05, 0.94)
  );

  private static final List<Team> TEAMS = List.of(
    new Team("rbr", "Red Bull", 98),
    new Team("fer", "Ferrari", 95),
    new Team("mer", "Mercedes", 93),
    new Team("mcl", "McLaren", 91),
    new Team("ast", "Aston Martin", 87)
  );

  private static final List<Driver> DRIVERS = List.of(
    new Driver("Max Verstappen", 98),
    new Driver("Charles Leclerc", 96),
    new Driver("Lewis Hamilton", 97),
    new Driver("Lando Norris", 94),
    new Driver("Fernando Alonso", 95),
    new Driver("George Russell", 92),
    new Driver("Carlos Sainz", 91),
    new Driver("Sergio Perez", 89)
  );

  public PredictResponse predict(PredictRequest request) {
    Circuit circuit = CIRCUITS.stream().filter(c -> c.id().equals(request.getCircuitId())).findFirst().orElse(CIRCUITS.get(0));
    Compound compound = COMPOUNDS.stream().filter(c -> c.id().equals(request.getCompoundId())).findFirst().orElse(COMPOUNDS.get(1));
    Team team = TEAMS.stream().filter(t -> t.id().equals(request.getTeamId())).findFirst().orElse(TEAMS.get(0));
    Driver driver = DRIVERS.stream().filter(d -> d.name().equals(request.getDriverName())).findFirst().orElse(DRIVERS.get(0));

    double fuelPenalty = (request.getFuel() - 1) * 0.035;
    double tireEffect = request.getTireAge() * compound.deg() * 0.9 * (1 + request.getTireAge() * 0.015);
    double compoundPenalty = (1 - compound.grip()) * circuit.baseLap();
    double tempEffect = Math.abs(request.getTrackTemp() - 38) * 0.04 + Math.abs(request.getAirTemp() - 25) * 0.02;
    double windEffect = request.getWind() * 0.008;
    double humEffect = request.getHumidity() > 70 ? (request.getHumidity() - 70) * 0.08 : 0;
    double dfDelta = "power".equals(circuit.type()) ? (request.getDownforce() - 3) * -0.12 : (request.getDownforce() - 3) * 0.1;
    double bbEffect = Math.abs(request.getBrakeBalance() - 50) * 0.06;
    double perfBonus = (100 - team.rating()) * 0.08 + (100 - driver.skill()) * 0.05;
    double total = circuit.baseLap() + fuelPenalty + tireEffect + compoundPenalty + tempEffect + windEffect + humEffect + dfDelta + bbEffect + perfBonus;
    double time = Math.max(total + (Math.random() - 0.5) * 0.15, circuit.baseLap() * 0.98);
    double s1 = circuit.s1() * (1 + (time - circuit.baseLap()) / circuit.baseLap());
    double s2 = circuit.s2() * (1 + (time - circuit.baseLap()) / circuit.baseLap());
    double s3 = circuit.s3() * (1 + (time - circuit.baseLap()) / circuit.baseLap());

    return new PredictResponse(time, s1, s2, s3, time - (circuit.baseLap() + 0.3), fuelPenalty, tireEffect);
  }

  private record Circuit(String id, String name, double baseLap, double s1, double s2, double s3, String type) {}
  private record Compound(String id, String name, double deg, double grip) {}
  private record Team(String id, String name, int rating) {}
  private record Driver(String name, int skill) {}
}
