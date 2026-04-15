package com.f1.predictor.controller;

import com.f1.predictor.model.PredictRequest;
import com.f1.predictor.model.PredictResponse;
import com.f1.predictor.service.PredictorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class PredictorController {

  private final PredictorService predictorService;

  @Autowired
  public PredictorController(PredictorService predictorService) {
    this.predictorService = predictorService;
  }

  @PostMapping("/predict")
  public PredictResponse predict(@RequestBody PredictRequest request) {
    return predictorService.predict(request);
  }
}
