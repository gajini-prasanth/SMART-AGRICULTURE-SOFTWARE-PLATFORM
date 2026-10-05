package com.smartagri.repository;

import com.smartagri.entity.MarketPrice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface MarketPriceRepository extends JpaRepository<MarketPrice, Long> {
    List<MarketPrice> findByCropNameIgnoreCase(String cropName);
    List<MarketPrice> findByStateIgnoreCase(String state);
    List<MarketPrice> findByPriceDate(LocalDate priceDate);
    List<MarketPrice> findByCropNameContainingIgnoreCaseOrMarketNameContainingIgnoreCaseOrLocationContainingIgnoreCase(String crop, String market, String location);
    List<MarketPrice> findByCropNameIgnoreCaseOrderByPriceDateAsc(String cropName);
}
