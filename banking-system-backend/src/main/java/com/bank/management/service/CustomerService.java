package com.bank.management.service;

import com.bank.management.dto.CustomerRequestDTO;
import com.bank.management.dto.CustomerResponseDTO;
import com.bank.management.dto.PaginatedResponseDTO;
import com.bank.management.entity.Customers;
import com.bank.management.repository.CustomerRepository;
import com.bank.management.repository.CustomerSequenceRepository;
import com.bank.management.sequence.CustomerSequence;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import com.bank.management.dto.PaginatedResponseDTO;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomerService {

    @Autowired
    private CustomerSequenceRepository customerSequenceRepository;
    @Autowired
    private CustomerSequenceService customerSequenceService;
    @Autowired
    private CustomerRepository customerRepository;

    // 1.Create a new Customer
    public CustomerResponseDTO createCustomer(CustomerRequestDTO request){

        Customers customer = new Customers();

        customer.setId(customerSequenceService.generateCustomerId());
        customer.setName(request.getName());
        customer.setPhone(request.getPhone());
        customer.setEmail(request.getEmail());
        customer.setAddress(request.getAddress());
        customer.setCreatedDate(LocalDateTime.now());

        Customers saved = customerRepository.save(customer);
        return mapToResponse(saved);
    }
    // 2.Get all customers
    public List<CustomerResponseDTO> getAllCustomers(){

         return customerRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Get by customer ID
    public  CustomerResponseDTO getCustomerById(String id){
          Customers customer = customerRepository.findById(id).orElseThrow(()->
                new RuntimeException("Customer not found with ID"+id));
          return mapToResponse(customer);
    }

    // Update customer
    public CustomerResponseDTO updateCustomer(String id, CustomerRequestDTO request){

        Customers customer = customerRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Customer ID not found"));

        customer.setName(request.getName());
        customer.setEmail(request.getEmail());
        customer.setPhone(request.getPhone());
        customer.setAddress(request.getAddress());

        return mapToResponse(customerRepository.save(customer));
    }

    // 5.Delete by ID
    public void deleteCustomer(String id){

        if(!customerRepository.existsById(id)){
            throw  new RuntimeException("Customer ID not found");
        }
        customerRepository.deleteById(id);
    }

    // Paginated get all customers
    public PaginatedResponseDTO<CustomerResponseDTO> getAllCustomersPaginated(int page,int size){
        Pageable pageable = PageRequest.of(page, size);
        Page<Customers> customerPage= customerRepository.findAll(pageable);

        List<CustomerResponseDTO> dtoList = customerPage.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return new PaginatedResponseDTO<>(
                dtoList,
                customerPage.getNumber(),
                customerPage.getSize(),
                customerPage.getTotalElements(),
                customerPage.getTotalPages(),
                customerPage.isLast(),
                customerPage.isFirst()
        );

    }

    // To convert the Entity to ResponseDTO
    public CustomerResponseDTO mapToResponse(Customers customers){
        return  new CustomerResponseDTO(
            customers.getId(),
            customers.getName(),
            customers.getPhone(),
            customers.getEmail(),
            customers.getAddress(),
            customers.getCreatedDate()
        );
    }
}
