package com.bank.management.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaginatedResponseDTO<T> {
    private List<T> content;        // The 5 records for the current page
    private int pageNumber;         // Current page index (0, 1, 2...)
    private int pageSize;           // How many per page (5)
    private long totalElements;     // Total records in DB (e.g. 23)
    private int totalPages;         // Total pages available (e.g. 5)
    private boolean isLast;         // Is this the last page?
    private boolean isFirst;        // Is this the first page?
}